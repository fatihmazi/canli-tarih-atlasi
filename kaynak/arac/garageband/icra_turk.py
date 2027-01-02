# Türk ve antik ezgileri bir icracı gibi işler: cümle nefesi, ses kavisi, nefesli/yaylı büyümesi, girişte perdeye kayış, hafif titreşim, çarpma.
# Perdeler (53 komalık düzen) değişmez; yalnız bir notanın içinde küçük kayma vardır. Vurmalılar aynı zaman eğrisiyle yürür.
import json,mido,random,math,bisect,re,os,csv,unicodedata,sys
W='/home/claude/w/arac/garageband/';SITE='/home/claude/w/site/'
SUR={'Flut','Obua','Klarnet','Fagot','Yaylilar','Yaylilar 2','Koro','Trompet','Korno','Erhu','Keman'};NEF={'Flut','Obua','Klarnet','Fagot'};TEL={'Klasik gitar','Akustik gitar','Arp','Guzheng','Koto','Pipa','Piyano'}
VR=['kudD','kudT','kudK','benD','benT','defD','defT','parZ','davD','davT','nakD','nakT','mehZ','tram','tramH','basD','orkZ','ucgen','kos','taiko','kakko','soko','tahta','tefD','tefT','cerD','cerT','darD','darT','darK']
ES={'kudD':'cerD','kudT':'cerT','kudK':'cerT','benD':'cerD','benT':'cerT','defD':'cerD','defT':'cerT','davD':'basD','davT':'cerT','tefD':'darD','tefT':'darT','cerD':'cerD','cerT':'cerT','parZ':'parZ','basD':'basD','tram':'tram','darD':'darD','darT':'darT','darK':'darK'}
def coz(M,o,s):
    """uzun MIDI'den bir eserin notaları: {çalgı:[[an,süre,nota,hız,bükme]]}"""
    P={}
    for t in M.tracks:
        x=0;pb=0;on={};L=[]
        for m in t:
            x+=m.time;z=x/960
            if z>o+s+4:break
            if m.type=='pitchwheel':pb=m.pitch
            elif m.type=='note_on' and m.velocity:on.setdefault(m.note,[]).append((z,m.velocity,pb))
            elif m.type in('note_on','note_off') and on.get(m.note):
                a,v,b=on[m.note].pop(0)
                if o-.05<=a<=o+s+.05:L.append([a-o,z-a,m.note,v,b])
        if L:P[t.name]=sorted(L)
    return P
def isle(P,vu,tur,tohum):
    """tur: serbest (ilahi, taksim havası, antik) | usul | bando"""
    R=random.Random(tohum);rub={'serbest':.085,'usul':.045,'bando':.018}[tur]
    ez=[n for t,L in P.items() if t not in('Kontrbas','Bas') for n in L];ez.sort();Z=[] # ezgi çizgisi
    for n in ez:
        if Z and n[0]-Z[-1][0]<.035:
            if n[2]>Z[-1][2]:Z[-1][2]=n[2]
            Z[-1][1]=max(Z[-1][1],n[1])
        else:Z.append([n[0],n[1],n[2]])
    son=max(n[0]+n[1] for L in P.values() for n in L);ar=[b[0]-a[0] for a,b in zip(Z,Z[1:])]+[Z[-1][1]];med=sorted(ar)[len(ar)//2]
    # cümleler: 5-12 saniyede bir, en uzun kalışın ardından
    C=[0.];i=0
    while True:
        A=[(ar[j]/med+(.0 if Z[j][2]>Z[max(0,j-1)][2] else .25),j) for j in range(len(Z)-1) if C[-1]+4.5<=Z[j+1][0]<=C[-1]+12.5]
        if not A or son-C[-1]<9:break
        C.append(Z[max(A)[1]+1][0])
    C.append(son+.01);F=[R.uniform(.6,1.4) for _ in C];nc=len(C)-1
    def yer(x):i=min(nc-1,max(0,bisect.bisect_right(C,x+1e-4)-1));return i,(x-C[i])/max(.1,C[i+1]-C[i])
    ad=.05;K=int(son/ad)+60;T=[0.];sal=0
    for q in range(K):
        x=q*ad;i,u=yer(min(x,son));sal=sal*.96+R.gauss(0,.0035 if tur!='bando' else .0012)
        k=1+sal-rub*.5*F[i]*math.sin(math.pi*min(1,u/.9))
        uc=max(.7,(C[i+1]-C[i])*.16);d=C[i+1]-x
        if d<uc:k+=rub*1.5*F[i]*((uc-d)/uc)**1.5
        if x-C[i]<.5:k+=rub*.3
        if son-x<3.2:k+=(.38 if tur=='serbest' else .28 if tur=='usul' else .15)*((3.2-max(0,son-x))/3.2)**1.6
        T.append(T[-1]+k*ad)
    def zs(x):q=max(0,x)/ad;i=min(K-1,int(q));return T[i]+(T[i+1]-T[i])*(q-i)
    gen=[0,-4,2,5] # eserin dört bölümünde genel ses; son cümle hafifler
    def gn(x):
        v=gen[min(3,int(x/son*4))];i,_=yer(x);return v-(7 if i==nc-1 and tur!='bando' else 0)
    anc={};
    for (a,dd,p),w in zip(Z,ar):anc[round(a,2)]=w
    ortp={t:sum(n[2] for n in L)/len(L) for t,L in P.items()};O={}
    for ti,(t,L) in enumerate(P.items()):
        Y=[];CC=[];PB=[];bas=t in('Kontrbas','Bas','Kontrbas 2');gec=0 if ti==0 else R.uniform(.008,.022);ort=sum(n[3] for n in L)/len(L);tekli=all(b[0]-a[0]>.02 for a,b in zip(L,L[1:]))
        for j,(x,d,p,v,b) in enumerate(L):
            i,u=yer(x);h=ort+(v-ort)*.8+gn(x)+9*F[i]*math.sin(math.pi*min(1,u*1.05))**1.1-5+(p-ortp[t])*.3
            w=anc.get(round(x,2),d)
            if w>med*1.6:h+=5
            elif w<med*.6:h-=4
            if x-C[i]<.03:h+=3
            if u>.9:h-=6
            if bas:h=ort+(v-ort)+gn(x)*.6+3*math.sin(math.pi*u)
            h+=R.gauss(0,2.2);z=zs(x)+gec+abs(R.gauss(0,.005))+(R.uniform(0,.008) if not bas else 0);e=zs(x+d)+gec
            snr=L[j+1] if j+1<len(L) else None;cs=snr is None or yer(snr[0])[0]!=i
            if t in SUR:e=e-(.13 if cs and e-z>.5 else 0)+(.03 if not cs and tekli and not b and not(snr and snr[4]) and t not in NEF else 0)
            if snr and tekli:e=min(e,zs(snr[0])+gec-(.03 if snr[2]==p else -.02 if (t in SUR and t not in NEF and not b and not snr[4]) else .004))
            e=max(e,z+.05)
            # çarpma: komşu perdeden kısa dokunuş (yalnız ezgide geçen gerçek perde)
            if t in(NEF|{'Yaylilar','Keman'}) and tur!='bando' and tekli and j and e-z>.42 and x-C[i]>.1 and R.random()<.2:
                pr=L[j-1];nx=snr or pr
                for q in(nx,pr):
                    f=(q[2]-p)*100+(q[4]-b)/8192*200
                    if 70<f<290:
                        g=.062+R.uniform(0,.02);Y.append([z,g,q[2],max(20,h-10)]);PB.append((z-.002,q[4]));z+=g+.002;break
            Y.append([z,e-z,p,max(22,min(116,h))])
            if tekli or b:
                kay=0
                if tekli and t in(NEF|{'Yaylilar','Keman','Erhu'}) and tur!='bando' and x-C[i]<.03 and e-z>.35:
                    kay=-1100 if t in NEF else -700
                    for q in range(7):PB.append((z-.002+q*.016,int(b+kay*(1-q/6)**1.5)))
                else:PB.append((z-.002,b))
                if tekli and t in NEF and e-z>.75 and tur!='bando':# uzun seste hafif titreşim ±7 sent
                    q=z+.32;f0=R.uniform(4.7,5.4);g=R.uniform(.7,1.15)
                    while q<e-.05:
                        s=min(1,(q-z-.32)/.5);PB.append((q,int(b+290*g*s*math.sin(2*math.pi*f0*(q-z-.32)))));q+=.025
                    PB.append((e-.01,b))
        if t in SUR:
            uz=[y for y in Y if y[1]>.85];x=0
            while x<=son:
                i,u=yer(x);s=zs(x);v=88+gn(x)*.8+15*F[i]*math.sin(math.pi*min(1,u))-3
                for y in uz:
                    if y[0]<=s<y[0]+y[1]:r=(s-y[0])/y[1];v+=-10+19*math.sin(math.pi*min(1,r*1.15))-8*max(0,r-.7)/.3;break
                CC.append((s,int(max(45,min(127,v)))));x+=.06 if uz else .12
        O[t]=(Y,PB,CC)
    U=[]
    for x,k,v in vu:
        i,u=yer(x);U.append([round(max(0,zs(x)+R.gauss(0,.004)),3),k,round(v*(1+gn(x)*.012)*(.93+.14*math.sin(math.pi*min(1,u)))*R.uniform(.93,1.07),3)])
    return O,U,zs(son)
def yaz(L,cikis,PR):
    EV={};Y={};off=2.;T=lambda s:round(s*960)
    for ad,(O,U,s) in L:
        for t,(N,PB,CC) in O.items():
            e=EV.setdefault(t,[]);e+=[(T(off-.6),0,mido.Message('pitchwheel',pitch=0)),(T(off-.6),0,mido.Message('control_change',control=11,value=95))]
            e+=[(T(off+max(-.5,a)),1,mido.Message('pitchwheel',pitch=max(-8192,min(8191,b)))) for a,b in PB]+[(T(off+a),1,mido.Message('control_change',control=11,value=b)) for a,b in CC]
            bir={}
            for n in sorted(N):bir.setdefault(n[2],[]).append(n)
            for p,q in bir.items():
                for a,b in zip(q,q[1:]+[None]):
                    d=a[1] if not b else min(a[1],b[0]-a[0]-.02)
                    if d<.02:continue
                    e.append((T(off+a[0]),2,mido.Message('note_on',note=p,velocity=round(a[3]))));e.append((T(off+a[0]+d),-1,mido.Message('note_off',note=p)))
        Y[ad]=[round(off,3),round(s,3),list(O),U];off=float(math.ceil(off+s+6))
    M=mido.MidiFile(ticks_per_beat=480);assert len(EV)<=15,len(EV)
    for c,(t,e) in enumerate(EV.items()):
        ch=c if c<9 else c+1;q=mido.MidiTrack();M.tracks.append(q);q.append(mido.MetaMessage('track_name',name=t))
        if not c:q.append(mido.MetaMessage('set_tempo',tempo=500000))
        q.append(mido.Message('program_change',channel=ch,program=PR[t]));p=0
        for a,_,m in sorted(e,key=lambda e:e[:2]):q.append(m.copy(channel=ch,time=a-p));p=a
    M.save(cikis);return Y,off
def hepsi():
    H={};PR={};PAN={}
    for no in range(1,16):
        d=json.load(open(W+f'toplu/yer{no}.json'));M=mido.MidiFile(W+f'toplu/atlas{no}.mid')
        for t in M.tracks:PR.setdefault(t.name,next(m.program for m in t if m.type=='program_change'))
        for a,p,_ in d['iz']:PAN[a]=p
        for k,(o,s,c,v) in d['parca'].items():H[k]=(M,o,s,v)
    M=mido.MidiFile('/mnt/user-data/uploads/Music/yerli_liste.mid')
    for t in M.tracks:PR.setdefault(t.name,next(m.program for m in t if m.type=='program_change'))
    PAN.setdefault('Keman',80);PAN.setdefault('Bas',64)
    for k,(o,s,h) in json.load(open(W+'yer.json')).items():
        v=[]
        for b in json.load(open(SITE+f'yemek/{k}.json'))['b']:
            if b['c']!='vur':continue
            x=0
            for i in range(0,len(b['o']),4):
                x+=b['o'][i]/200;e=ES.get(VR[int(b['o'][i+2])])
                if e:v.append([x,e,b['o'][i+3]/100])
        H['yerli_'+k]=(M,o,s,sorted(v))
    return H,PR,PAN
