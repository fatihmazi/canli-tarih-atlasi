# Yerli sözsüz seçki: dönem ve yöre çalgılarıyla, akorsuz, heterofonik düzen.
# Herkes aynı ezgiyi kendi süslemesiyle çalar; alttan yalnız karar (ahenk) teli ya da dem sesi gelir.
import sys,os,json,math,bisect
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from arac import *
from yemek_yap import GRP,yaz,CK
# çalgı: kanal çalgısı, sekizli, düzey, süsleme huyu
# carp çarpma, alt alttan kayış, tek tezene/mızrap yenileme aralığı (sn), ttr uzun seste titretme, sey küçük notaları atlama, dol atlamayı doldurma, gec gecikme (sn), okt sekizli ekleme, tri uzun seste dönüş
CAL={'bag':('baglama',-1,.5,dict(carp=.24,tek=.27,dol=.34,gec=0)),'tan':('tanbur',-1,.52,dict(carp=.22,tek=.3,dol=.18,gec=0)),'ud':('ud',-1,.5,dict(carp=.14,tek=.34,dol=.2,gec=.006)),'lav':('lavta',-1,.44,dict(carp=.1,tek=.3,dol=.1,gec=.01)),'kan':('kanun',0,.34,dict(carp=.16,ttr=.085,dol=.3,okt=.55,gec=-.004)),'san':('santur',0,.3,dict(carp=.06,ttr=.075,dol=.12,okt=.2,gec=.004)),
'ney':('ney',0,.34,dict(alt=.5,carp=.12,tri=.5,sey=.35,gec=.02)),'kav':('kaval',0,.34,dict(alt=.34,carp=.3,tri=.65,sey=.2,gec=.016)),'kmc':('kemence',0,.27,dict(alt=.42,carp=.2,tri=.35,sey=.15,gec=.014)),'kmn':('kemane',-1,.33,dict(alt=.46,carp=.26,tri=.4,sey=.2,gec=.018)),'kar':('karkemence',0,.25,dict(carp=.5,tri=.5,sey=0,gec=.004)),'keman':('keman',0,.26,dict(alt=.24,carp=.16,tri=.3,sey=.1,gec=.01)),'klr':('klarnet',0,.24,dict(alt=.36,carp=.26,tri=.45,sey=.1,gec=.012)),'zur':('zurna',0,.13,dict(carp=.3,tri=.5,sey=.1,gec=.01)),'reb':('rebap',-1,.3,dict(alt=.4,carp=.12,tri=.25,sey=.35,gec=.02))}
KIT={'kud':('kudD','kudT','kudK',1),'ben':('benD','benT','kudK',.9),'def':('defD','defT','defT',.9),'cer':('cerD','cerT','cerT',.8),'dar':('darD','darT','darK',.8),'zey':('davD','cerT','cerT',.66),'karD':('davD','cerT','cerT',.62)}
def yerli(k,f,bol,hiz,kay,kit,no,uz=150,zil=0,dem=None,ahenk=None):
    d=symb(f);p=Parca(no);h=hiz;N=d['N'];O=d['O'];T=d['T'];ker=N[-1][2];r=p.r
    for z,(c,ok,g,hu) in CAL.items():p.kanal(z,c,0,g)
    p.kanal('ah',ahenk or 'tanbur',0,.3);p.kanal('dem','dem',0,.1);p.kanal('vur','vur',0,.3)
    son=T
    if T*h>uz+15:
        iyi=[]
        for i in range(4,int(O[-1][0])+1):
            t=sure_of(O,i)
            if uz*.62<t*h<uz+12:
                on=[n for n in N if n[0]<t-1e-3]
                if on and abs(on[-1][2]-ker)<=1:iyi.append(t)
        if iyi:son=iyi[-1]
        else:
            z=[n[0]+n[1] for n in N if abs(n[2]-ker)<=1 and n[1]>.55 and uz*.55<n[0]*h<uz+10]
            if z:son=z[-1]
    N=[n for n in N if n[0]<son-1e-3];dz=sorted({n[2] for n in d['N']})
    ust=lambda q:next((x for x in dz if q+3<x<=q+10),q+9);alt=lambda q:next((x for x in reversed(dz) if q-10<=x<q-3),q-9)
    G=[];m0=int(O[0][0]);M=int(O[-1][0])+1
    for m in range(m0,M):
        u=[x for x in d['U'] if x[0]<=m+.01][-1];n=u[1]*8//u[2] if u[2]<16 else u[1];kac=1
        if n>12:
            kac=max(1,round(n/8));kac=kac if n%kac==0 else 1;n//=kac
        gr=GRP.get(n) or ([2]*(n//2-1)+[2+n%2] if n>3 else [n])
        for j in range(kac):
            x=0
            for g in gr:G.append((m+(j+x/n)/kac,m+(j+(x+g)/n)/kac,g,x==0));x+=g
    G=[g for g in G if g[0]<O[-1][0]-1e-6 and sure_of(O,g[0])<son-.02]
    tm=[sure_of(O,i) for i in range(m0,M)];tm=[t for t in tm if t<son];nb=len(bol)
    sn=[0]+[min(tm,key=lambda t:abs(t-son*i/nb)) for i in range(1,nb)]+[son];t0=.35;P=lambda q,ok:K(q)+kay+1200*ok
    def cal(z,L,g):
        c,ok,_,H=CAL[z];tel=c in('baglama','tanbur','ud','lavta','kanun','santur');lag=H['gec'];i=0
        L=[list(n) for n in L]
        # küçük, zayıf notaları atlayan çalgı önceki sesi uzatır
        if H.get('sey'):
            R=[]
            for n in L:
                zay=n[1]*h<.3 and abs(n[3]*8-round(n[3]*8))>.02
                if R and zay and n[0]-(R[-1][0]+R[-1][1])<.02 and r.random()<H['sey']:R[-1][1]+=n[1]
                else:R.append(n)
            L=R
        for i,(t,du,q,of,car) in enumerate(L):
            x=t0+t*h+lag+r.gauss(0,.004);e=du*h;v=g*(.84+.16*(of%1<.02)+.05*(e>.5)-.08*(e<.15))*(1+.07*math.sin(t*.33));nx=L[i+1] if i+1<len(L) and L[i+1][0]-(t+du)<.03 else None;yeni=i==0 or t-(L[i-1][0]+L[i-1][1])>.03;y=P(q,ok)
            if tel:
                bt=e;carp=car if car and e>.16 else (ust(q) if e>.24 and r.random()<H['carp'] else None)
                if carp:p.ek(z,x-.05,.05,P(carp,ok),v*.58)
                fl=nx and e>.3 and abs(nx[2]-q)>=14 and r.random()<H['dol']
                if fl:# atlarken aradaki perdeye uğra
                    ar=[a for a in dz if min(q,nx[2])+3<a<max(q,nx[2])-3]
                    if ar:bt=e-min(.16,e*.3);p.ek(z,x+bt,e-bt,P(ar[len(ar)//2],ok),v*.62)
                p.ek(z,x,bt,y,v)
                if H.get('okt') and e>.22 and r.random()<H['okt']:p.ek(z,x+.011,bt,y-1200,v*.46)
                if H.get('ttr') and bt>.62:# kanun ve santurda uzun sesi çırpma
                    a=.24 if z=='kan' else .2;s=H['ttr']*(.95+.1*r.random());j=0
                    while a<bt-.1:p.ek(z,x+a,s,y if j%2==0 or z=='san' else y-1200,v*(.3+.14*math.sin(math.pi*a/bt)));a+=s;j+=1
                elif H.get('tek') and bt>H['tek']*1.9:# tezene ve mızrap tazeleme, aşağı yukarı
                    m=max(2,round(bt/H['tek']));s=bt/m
                    for j in range(1,m):
                        if z!='bag' and r.random()<.3:continue
                        p.ek(z,x+j*s,s,y,v*(.56 if j%2 else .68)*(1-.25*j/m))
                        if z=='bag' and r.random()<.3:p.ek(z,x+(j+.5)*s,s*.5,y,v*.42)
                # inici cümle başında kanun kaydırması
                if z=='kan' and yeni and e>.5 and r.random()<.35:
                    ar=[a for a in dz if q<a<=q+24][:4][::-1]
                    for j,a in enumerate(ar):p.ek(z,x-.05*(len(ar)-j),.06,P(a,ok),v*.4)
            else:
                a=x;b=e
                if car and e>.22:p.ek(z,a,.06,P(car,ok),v*.8);a+=.06;b-=.06
                elif yeni and e>.28 and r.random()<H.get('alt',0)*1.5:s=min(.09,e*.25);p.ek(z,a,s,y-170,v*.62);a+=s;b-=s
                elif e>.24 and r.random()<H.get('carp',0):p.ek(z,a,.055,P(ust(q),ok),v*.82);a+=.055;b-=.055
                if b>.85 and r.random()<H.get('tri',0):
                    s=b*.56
                    if z=='kar':# Karadeniz kemençesinde kısa titretme
                        p.ek(z,a,b*.4,y,v);w=a+b*.4;j=0
                        while w<a+b*.72:p.ek(z,w,.07,P(ust(q),ok) if j%2==0 else y,v*.86);w+=.07;j+=1
                        p.ek(z,w,a+b-w,y,v*.94)
                    else:p.ek(z,a,s,y,v);p.ek(z,a+s,.085,P(ust(q),ok),v*.84);p.ek(z,a+s+.085,.085,y,v*.88);p.ek(z,a+s+.17,.085,P(alt(q),ok),v*.8);p.ek(z,a+s+.255,b-s-.255,y,v*.94)
                else:p.ek(z,a,b,y,v)
    kar=(K(ker)+kay)
    while kar>5300:kar-=1200
    while kar<4100:kar+=1200
    D_,T_,K_,kg=KIT[kit]
    for bi,B in enumerate(bol):
        a,b=sn[bi],sn[bi+1];L=[n for n in N if a-1e-4<=n[0]<b-1e-4];Z=B.split('+')
        for j,z in enumerate(Z):cal(z,L,.64 if j==0 else .5 if j==1 else .44)
        dol=len(Z)
        for gi,(x,y,g,ol) in enumerate(G):
            s=sure_of(O,x)
            if not(a-.01<=s<b-.02):continue
            e=sure_of(O,y)-s;u=e/g*h;X=t0+s*h;vg=kg*(.5+.07*dol)
            if ol:p.vur('vur',X,D_,vg);p.ek('ah',X,min(2.4,e*h*2),kar,.4)
            elif gi%2==0 and g>=2 and r.random()<.5:p.vur('vur',X,D_,vg*.66)
            else:p.vur('vur',X,T_,vg*.72)
            if g>=3 or (g==2 and u>.2):
                if r.random()<.8:p.vur('vur',X+(g-1)*u,K_ if r.random()<.6 else T_,vg*.42)
            if g>=4 or u>.42:
                if r.random()<.7:p.vur('vur',X+(g/2)*u if g>=4 else X+u*.5,T_,vg*.46)
            if zil and ol:p.vur('vur',X,'parZ',.24)
            if zil and not ol and r.random()<.3:p.vur('vur',X,'parZ',.13)
        if dem and bi==nb-1 or dem==2:
            x=t0+a*h
            while x<t0+b*h-.5:q=min(6,t0+b*h-x);p.ek('dem',x,q,kar,.42);x+=q
    Tn=t0+son*h
    for z in CAL:
        L=p.b[z]
        if L:
            n=max(L,key=lambda n:n[0]+n[1])
            if n[0]+n[1]>Tn-.6:n[1]+=1.1 if CAL[z][0] not in('baglama','tanbur','ud','lavta','kanun','santur') else .8
    p.ek('ah',Tn+.05,2,kar,.5);p.vur('vur',Tn+.02,D_,kg*.45)
    p.insan('vur',.005,.07);p.agirlas(Tn-2.4,Tn,1.32);yaz(k,p.cikti(1,2.4));return p
T_=-500
Y=[# türküler: bağlama, kaval, kabak kemane
('uskudar','nihavent--turku--nimsofyan--uskudara_gider--',['ud','kan+ud','klr+ud','keman+kan+ud'],.84,-700,'dar'),
('fikrimden','buselik--turku--semai--fikrimden_geceler--',['bag','kmn+bag','kav+bag','kmn+kav+bag'],.9,-500,'cer'),
('sari_gelin','huseyni--turku--curcuna--sari_gelin--erzurum',['kav','bag+kav','kmn+bag+kav'],1,-500,'cer'),
('gesi','beyati--turku--nimsofyan--gesi_baglarinda--kayseri',['bag','kav+bag','kmn+bag','kav+kmn+bag'],.95,-500,'cer'),
('drama','ussak--turku--turkaksagi--drama_koprusu--',['bag','klr+bag','kmn+bag','klr+kmn+bag'],1,-500,'dar'),
('mayadag','hicaz--turku--turkaksagi--mayadagdan_kalkan--',['klr','bag+klr','keman+bag','klr+keman+bag'],.95,-500,'dar'),
('indim_havuz','huzzam--turku--sofyan--indim_havuz--istanbul',['kan','ud+kmc','ney+kan','kmc+ud+kan'],.95,-700,'def'),
('feslegen','isfahan--turku--aksak--feslegen_ektim--tanburi_mustafa_cavus',['tan','ney+tan','san+tan','kmc+ney+tan'],.95,-500,'kud'),
('yemenim','mahur--turku--sofyan--yemenimde_hare_var--',['ud','kan+ud','kmc+ud','kan+kmc+ud'],.95,-900,'def'),
('niksar','mahur--turku--sofyan--niksarin_fidanlari--tokat',['bag','kav+bag','kmn+kav+bag'],.95,-900,'cer'),
('elif','kurdi--turku--agiraksak--elif_dedim--kutahya',['bag','kav+bag','kmn+kav+bag'],.95,-500,'cer'),
('carsamba','hicaz--turku--turkaksagi--carsambayi_sel--',['bag','kar+bag','kav+kar+bag'],.95,-500,'karD'),
('cokertme','muhayyerkurdi--turku--sofyan--cokertmeden_ciktim_da--',['bag','klr+bag','kmn+bag','klr+kmn+bag'],.95,-900,'zey'),
('harmandali','hicaz--zeybek--agiraksak--harmandali--ege',['bag','klr+bag','zur+bag','klr+zur+bag'],.95,-500,'zey'),
('kordon','rast--zeybek--agiraksak--kordon_zeybegi--',['ud','keman+ud','klr+ud','keman+klr+ud'],.95,-500,'dar'),
('cemil_zeybek','nikriz--zeybek--aksak--1--tanburi_cemil_bey',['tan','kmc+tan','ud+tan','kmc+ud+tan'],.9,-500,'def'),
('cemil_sirto','nikriz--sirto--nimsofyan----tanburi_cemil_bey',['kmc','kan+ud','kmc+lav','kmc+kan+ud'],1.1,-700,'dar'),
('cemil_longa','nikriz--longa--nimsofyan----tanburi_cemil_bey',['kan','kmc+ud','keman+lav','keman+kmc+kan+ud'],1.12,-700,'dar'),
('sehnaz_longa','sehnaz--longa--sofyan----santuri_ethem_efendi',['san','kan+ud','keman+san','klr+keman+san+ud'],1.1,-900,'dar'),
('sebuh_longa','kurdilihicazkar--longa--nimsofyan----kemani_sebuh',['keman','kan+ud','klr+lav','keman+klr+kan+ud'],1.1,-700,'dar'),
('cecen','huseyni--oyunhavasi--nimsofyan--cecen_kizi--tanburi_cemil_bey',['kmc','tan+kmc','kan+tan','kmc+kan+tan'],1.1,-700,'def'),
# klasik takım: tanbur, ney, kemençe, kanun, kudüm
('gulnihal','rast--sarki--semai--yine_bir_gulnihal--dede_efendi',['tan','kmc+tan','ney+tan','kmc+ney+tan'],.97,-500,'kud'),
('vucud','nihavent--sarki--yuruksemai_ii--vucud_ikliminin--haci_arif_bey',['ney','kan+tan','kmc+ney+kan+tan'],.97,-500,'kud'),
('gamzede','ussak--sarki--sofyan--gamzedeyim_deva--tatyos_efendi',['ud','keman+ud','kan+ud','keman+kan+ud'],.95,-500,'kud'),
('mani','hicazkar--sarki--kapali_curcuna--mani_oluyor--tatyos_efendi',['kan','keman+ud','kmc+kan','keman+kmc+kan+ud'],.95,-500,'def'),
('ferahfeza','ferahfeza--sazsemaisi--aksaksemai----tanburi_cemil_bey',['tan','kmc+tan','ney+kan','kmc+ney+kan+tan'],.9,-700,'kud'),
('acemkurdi','acemkurdi--sazsemaisi--aksaksemai----muallim_ismail_hakki_bey',['kan','tan+ney','kmc+ud','kmc+ney+kan+tan'],.9,-900,'kud'),
('bin_gul','nihavent--sarki--senginsemai--bin_gul--lemi_atli',['ney','kan+ud','kmc+ney+kan+ud'],.95,-500,'kud')]
if __name__=='__main__':
    sec=set(sys.argv[1:])
    for i,(k,f,b,h,kay,kit) in enumerate(Y):
        if sec and k not in sec:continue
        kl=any(x in ' '.join(b) for x in('bag',))
        p=yerli(k,f,b,h,kay,kit,500+i,zil=k in('cemil_longa','sehnaz_longa','sebuh_longa','cemil_sirto','kordon'),dem=k in('sari_gelin','elif','fikrimden','ferahfeza','vucud','bin_gul'),ahenk='baglama' if kl else 'tanbur' if 'tan' in ' '.join(b) else 'ud')
        print(k,round(p.son()),'sn',sum(map(len,p.b.values())),'ses',os.path.getsize(f'{CK}/{k}.json')//1024,'KB')
