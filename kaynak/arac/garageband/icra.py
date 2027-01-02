# Telifsiz notayı (MIDI) bir icracı gibi çalınacak hâle getirir: soluk alan tempo, cümle kavisi, öne çıkan ezgi, pedal, ses büyümeleri
import mido,math,random,bisect
IZ={'P':('Piyano',0,64),'G':('Klasik gitar',24,58),'A':('Arp',46,84),'F':('Flut',73,58),'O':('Obua',68,70),'K':('Klarnet',71,72),'H':('Korno',60,46),'V':('Keman',48,40),'W':('Keman 2',48,54),'Y':('Viyola',48,76),'C':('Cello',48,86),'X':('Bas yaylilar',48,70),'R':('Koro',52,64),'N':('Org',19,64),'B':('Fagot',70,58),'T':('Trompet',56,76),'U':('Trombon',57,58)}
SUREN=set('FOKHVWYCXRNBTU');YAY=set('VWYCX')
def oku(p):
    """→ notalar [vuruş,süre,perde,hız,iz], ölçü başları, son"""
    M=mido.MidiFile(p);tb=M.ticks_per_beat;N=[];TS=[];TP=[]
    for ti,t in enumerate(M.tracks):
        x=0;on={}
        for m in t:
            x+=m.time
            if m.type=='time_signature':TS.append((x/tb,m.numerator*4/m.denominator))
            elif m.type=='set_tempo':TP.append((x/tb,m.tempo/1e6))
            elif m.type=='note_on' and m.velocity:on.setdefault((m.channel,m.note),[]).append((x,m.velocity))
            elif m.type in('note_off','note_on'):
                q=on.get((m.channel,m.note))
                if q:a,v=q.pop(0);N.append([a/tb,(x-a)/tb,m.note,v,ti])
    N.sort();son=max(n[0]+n[1] for n in N);TS=sorted(set(TS)) or [(0,4)];B=[]
    if TS[0][0]>0:TS.insert(0,(0,TS[0][1]))
    for i,(a,l) in enumerate(TS):
        b=TS[i+1][0] if i+1<len(TS) else son;x=a
        while x<b-1e-6:B.append(x);x+=l
    return N,B,son,sorted(set(TP)) or [(0,.5)]
def icra(p,c):
    """c: cal {iz:çalgı} ya da 'P'; bpm (dörtlük); rub 0-.2; cum ölçü; ezgi [iz] ya da 'ust'; pedal 'olcu'|vuruş sayısı|0; ahenk=eksik ölçü; fark (ezgi payı)
    dyn [(ölçü,hız çarpanı)] ; yav [(ölçü,çarpan)] ; kes (a,b) ölçü aralığı; oct {çalgı:12}"""
    N,B,son,TP=oku(p);R=random.Random(7)
    if c.get('ek'):l=B[1]-B[0];B=[0]+[c['ek']+i*l for i in range(int((son-c['ek'])/l)+2) if c['ek']+i*l<son-1e-6]
    N=[[*n,1,None] for n in N]
    if c.get('ekle'):N+=[[*n,1,None] for n in c['ekle'](N,B)];N.sort(key=lambda n:n[:5])
    if c.get('sira'):# (ilk ölçü, son ölçü, ses çarpanı, çalgı değişikliği)
        Z=[];BB=[];TT=[];y=0;B2=[*B,son]
        for q in c['sira']:
            a,b=q[:2];k=q[2] if len(q)>2 else 1;dg=q[3] if len(q)>3 else None;x0=B2[a];x1=B2[b]
            Z+=[[n[0]-x0+y,min(n[1],x1-n[0]),*n[2:5],k,dg] for n in N if x0-1e-6<=n[0]<x1-1e-6];BB+=[z-x0+y for z in B2[a:b]];TT+=[(max(x,x0)-x0+y,t) for x,t in TP if x<x1];y+=x1-x0
        N=sorted(Z,key=lambda n:n[:5]);B=BB;son=y;TP=TT
    cal=c.get('cal','P');ins=lambda t,g=None:(g or {}).get(t,cal if isinstance(cal,str) else cal.get(t))
    N=[n for n in N if ins(n[4],n[6])];TP=sorted(TP)
    L=B[1]-B[0] if len(B)>1 else 4;ust=B[2]-B[1] if len(B)>2 else L;auf=c.get('auf',0) # eksik ölçü
    olc=lambda x:bisect.bisect_right(B,x+1e-6)-1
    def ofr(x):i=max(0,olc(x));w=(B[i+1] if i+1<len(B) else son)-B[i];return i,(x-B[i])/max(w,.01)
    cum=c.get('cum',4);rub=c.get('rub',.06);toplam=len(B)
    def cev(liste,x,v=1):
        if not liste:return v
        m=sum(ofr(x));p=[(a,b) for a,b in liste];
        if m<=p[0][0]:return p[0][1]
        for (a,b),(d,e) in zip(p,p[1:]):
            if a<=m<d:return b+(e-b)*(m-a)/(d-a)
        return p[-1][1]
    taban=60/c['bpm'];ilk=TP[0][1];nf=int(toplam/cum)+3 # her cümle başka: esneme payı, salınım, tepe notada oyalanma
    pay=[R.uniform(.55,1.35)*(1.3 if i%2 else .85) for i in range(nf)];sal=[0.]
    for i in range(toplam+4):sal.append(sal[-1]*.72+R.gauss(0,min(.016,.004+rub*.13)))
    TE={}
    for n in N:
        if not isinstance(c.get('ezgi','ust'),str) and n[4] not in c['ezgi'] or n[1]<.45:continue
        w=int(max(0,sum(ofr(n[0]))-auf)//cum)
        if w not in TE or (n[2],n[1])>TE[w][:2]:TE[w]=(n[2],n[1],n[0])
    def sure(x):
        i,f=ofr(x);m=i+f-auf;u=(m%cum)/cum;w=max(0,int(m//cum));rb=rub*pay[min(nf-1,w)]
        k=1+sal[i]*(1-f)+sal[i+1]*f-rb*.55*math.sin(math.pi*min(1,u/.92)) # ortada ileri
        if u>1-1/cum/1.6:k+=rb*((u-(1-1/cum/1.6))/(1/cum/1.6))**1.6 # cümle sonunda soluk
        if w in TE and TE[w][2]<=x<TE[w][2]+min(1,TE[w][1]):k+=rub*.7
        k+=rub*.35*math.exp(-u*cum*4) # cümle başı yerleşir
        kal=toplam-(i+f);g=c.get('sonyav',1.5)
        if kal<g:k*=1+c.get('sonk',.55)*((g-kal)/g)**1.5
        t=taban
        if c.get('notatempo'):
            z=[b for a,b in TP if a<=x+1e-6];t=taban*(z[-1]/ilk if z else 1)
        return t*k*cev(c.get('yav'),x)
    adim=1/24;K=int(son/adim)+48;T=[0.]
    du=list(c.get('dur',[]))
    for i in range(K):
        T.append(T[-1]+sure(i*adim)*adim)
        for q in du[:]:
            if sum(ofr((i+1)*adim))>=q[0]:T[-1]+=q[1];du.remove(q)
    def zs(x):q=x/adim;i=min(K-1,int(q));return T[i]+(T[i+1]-T[i])*(q-i)
    # ezgiyi bul
    ez=c.get('ezgi','ust');grp={}
    for n in N:grp.setdefault(round(n[0]*96),[]).append(n)
    for n in N:n.insert(5,0) # [vuruş,süre,perde,hız,iz,ezgi,çarpan,değişiklik]
    if ez=='ust':
        alt=c.get('ezalt',55);tut=[]
        for x in sorted(grp):
            g=grp[x];m=max(g,key=lambda n:n[2]);tut=[q for q in tut if q[0]+q[1]>m[0]+.05]
            if m[2]>=alt and not any(q[2]>m[2] for q in tut):m[5]=1
            tut+=g
    else:
        for g in grp.values():
            for t in ez:
                q=[n for n in g if n[4]==t]
                if q:max(q,key=lambda n:n[2])[5]=1
    fark=c.get('fark',13);E={};ort={}
    for t in {n[4] for n in N}:q=[n[2] for n in N if n[4]==t];ort[t]=sum(q)/len(q)
    hz=sorted(n[3] for n in N);orth=hz[len(hz)//2];don=c.get('notahiz',.55)
    for g in grp.values():
        g.sort(key=lambda n:n[2])
        for j,n in enumerate(g):
            x,d,p_,v,t,e,kt,dg=n;II=ins(t,dg);I=II[0];i,f=ofr(x);DV=cev(c.get('dyn'),x,62)*kt;fk=fark*min(1.1,DV/60);u=((i+f-auf)%cum)/cum
            h=DV-fk+(v-orth)*don+(7*pay[min(nf-1,max(0,int((i+f-auf)//cum)))])*math.sin(math.pi*min(1,u*1.02))**1.2-2.5
            h+=(p_-ort[t])*.28 if e else (p_-ort[t])*.08
            h+=fk if e else (-c.get('ic',9) if j else -c.get('ic',9)*.35)
            if f<.01:h+=3.5
            elif abs(f*L-round(f*L))<.01:h+=1
            else:h-=1.5
            if u>1-.5/cum and e:h-=5 # cümle sonu hafifler
            
            if c.get('bach'):
                y=(f*L)%2;h+=9*(y<.01)+(p_-ort[t])*.25-(2 if round(f*L*4)%2 else 0)
            h+=R.gauss(0,1.7)
            z=zs(x);w=zs(x+d)-z
            if I=='P':z+=0 if e else min(.03,max(.004,1.1*(fark+c.get('ic',9)*.5)/1000))+R.uniform(-.003,.004);w=w*c.get('leg',1.0)+(.03 if c.get('leg',1)>=1 else 0)
            elif I in'GA':z+=j*.013;w=max(w,.25)
            else:z+=R.uniform(0,.016);w=w*c.get('leg',1)+(.045 if I in YAY and c.get('leg',1)>=1 else -.01)
            z+=abs(R.gauss(0,.003))
            if c.get('cinla') and I in'GA':w=max(w,min(zs(x+c['cinla']-((f*L)%c['cinla']))-zs(x)+.15,2.6))
            for I in II:
                g2=(h+c.get('ses',{}).get(I,0));g2=64+(g2-64)*.62 if I in SUREN else g2
                E.setdefault(I,[]).append([max(0,z),max(.05,w),p_+c.get('tr',0)+c.get('oct',{}).get(t,0),max(30 if e else 25,min(122,g2)),e,x,d])
    # pedal
    PD={};pd=c.get('pedal')
    if pd:
        q=[];
        if pd=='olcu':X=[*B,son]
        else:
            X=[]
            for i,b in enumerate(B):
                s=B[i+1] if i+1<len(B) else son;y=b
                while y<s-1e-6:X.append(y);y+=pd
            X.append(son)
        for a,b in zip(X,X[1:]):q+=[[zs(a)+.05,127],[zs(b)-.005 if b<son else zs(b)+.9,0]]
        for I in E:
            if I=='P':PD[I]=q
    CC={}
    for I,L_ in E.items():
        if I not in SUREN:continue
        q=[];son_s=max(n[0]+n[1] for n in L_);y=0;L_.sort()
        uz=[n for n in L_ if n[1]>.9]
        x=0
        while x<=son+.01:
            i,f=ofr(min(x,son-.01));u=((i+f-auf)%cum)/cum;v=84+c.get('cc',{}).get(I,0)+(cev(c.get('dyn'),min(x,son-.01),62)-62)*.7+16*math.sin(math.pi*min(1,u))**1.1
            s=zs(x)
            for n in uz:
                if n[0]<=s<n[0]+n[1]:
                    r=(s-n[0])/n[1];v+=(-9+17*math.sin(math.pi*min(1,r*1.15))-(7*max(0,r-.7)/.3))*(1 if n[4] else .5);break
            q.append([s,int(max(34,min(127,v)))]);x+=.25
        CC[I]=q
    return E,PD,CC,zs(son)
def yaz(parcalar,cikis):
    """parcalar: [(ad,icra sonucu)] → tek uzun MIDI, 120 bpm"""
    T=lambda s:round(s*960);off=2.;EV={};Y={}
    for ad,(E,PD,CC,s) in parcalar:
        for I,L in E.items():
            e=EV.setdefault(I,[]);ss={}
            for n in sorted(L):ss.setdefault(n[2],[]).append(n)
            for p_,q in ss.items():
                for a,b in zip(q,q[1:]+[None]):
                    d=a[1]
                    if b:d=min(d,b[0]-a[0]-.035 if b[0]-a[0]>.09 else b[0]-a[0]-.012)
                    if d<.02:continue
                    e.append((T(off+a[0]),3,mido.Message('note_on',note=p_,velocity=round(a[3]))));e.append((T(off+a[0]+d),0,mido.Message('note_off',note=p_)))
            e.append((T(off-.5),1,mido.Message('control_change',control=64,value=0)));e.append((T(off-.5),1,mido.Message('control_change',control=11,value=100 if I in SUREN else 127)))
            for z,v in PD.get(I,[]):e.append((T(off+z),2,mido.Message('control_change',control=64,value=v)))
            for z,v in CC.get(I,[]):e.append((T(off+z),2,mido.Message('control_change',control=11,value=v)))
        Y[ad]=[round(off,3),round(s,3),[IZ[i][0] for i in E],[]];off=float(math.ceil(off+s+7))
    M=mido.MidiFile(ticks_per_beat=480);iz=[]
    for k,I in enumerate(i for i in IZ if i in EV):
        ch=k if k<9 else k+1;t=mido.MidiTrack();M.tracks.append(t);t.append(mido.MetaMessage('track_name',name=IZ[I][0]))
        if not k:t.append(mido.MetaMessage('set_tempo',tempo=500000))
        t.append(mido.Message('program_change',channel=ch,program=IZ[I][1]));p=0
        for a,_,m in sorted(EV[I],key=lambda e:e[:2]):t.append(m.copy(channel=ch,time=a-p));p=a
        iz.append([IZ[I][0],IZ[I][2]])
    M.save(cikis);return iz,Y,off
