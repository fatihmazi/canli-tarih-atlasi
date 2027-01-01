# CC0 kayıtlardan kısa, mono, sıkıştırılmış nota örnekleri: site/ornek/<çalgı>.mp3 (tek dosyada art arda) + dizin
import json,numpy as np,subprocess,os,glob,sys
from scipy.signal import resample_poly,butter,sosfiltfilt
O='/tmp/nota/orn/';OUT='/home/claude/w/nota_kod/ornek';os.makedirs(OUT,exist_ok=True);SR=44100
J=json.load(open(O+'sec.json'));KL={'V':'VCSL/','S':'VSCO-2-CE/'}
def oku(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True);return np.frombuffer(r.stdout,np.float32).astype(float)
def f0(x,yak):# beklenen sese yakın, oktav düzeltmeli perde ölçümü
    N=1<<18;s=x[:min(len(x),SR*2)];S=np.abs(np.fft.rfft(s*np.hanning(len(s)),N));F=np.fft.rfftfreq(N,1/SR);b=(-1,0,0)
    for ok in(-12,0,12):
        for c in np.arange(-70,71,1.0):
            f=440*2**((yak+ok-69+c/100)/12);p=0
            for h in range(1,9):
                i=int(round(f*h*N/SR))
                if i<len(S)-3:p+=np.log1p(S[i-1:i+2].max()/S.max()*300)/(h**.45)
            # oktav altı yanılmasını engelle: temel sesin kendisi de güçlü olmalı
            i=int(round(f*N/SR));p*=(.55+.45*min(1,S[i-2:i+3].max()/S.max()*25))
            if p>b[0]:b=(p,yak+ok,c)
    return b[1]*100+b[2]
def ince(x,c):# titreşimli seslerde ortalama perde: temel bandın anlık frekansı
    from scipy.signal import hilbert
    R=[]
    for h in(1,2,3):
        f=440*2**((c-6900)/1200)*h
        if f>9000:continue
        y=hilbert(sosfiltfilt(butter(2,[f*.955,f*1.045],'band',fs=SR,output='sos'),x));a=np.abs(y)**2;w=np.diff(np.unwrap(np.angle(y)))*SR/2/np.pi;u=a[1:]
        R.append((a.sum(),1200*np.log2(np.clip((w*u).sum()/u.sum(),f*.9,f*1.1)/f)))
    return c+max(R)[1]
def bas(x,es=.02):
    e=np.abs(x);m=np.convolve(e,np.ones(220)/220,'same');i=np.argmax(m>m.max()*es);return max(0,i-int(.004*SR))
SUR={'keman':3.2,'klarnet':3,'flut':3,'obua':3,'fagot':2.6,'trompet':2.6,'kornod':2.8,'tuba':2,'viyolonsel':3.2,'yayli':3.2,'blok':2.4,'kontrbasp':1.5,'arp':2.6,'piyano':3,'psalter':2.2}
DONGU={'keman','klarnet','flut','obua','fagot','trompet','kornod','tuba','viyolonsel','yayli','blok'}
def dongu(x):# kesintisiz uzatma: en benzer iki nokta arası, yumuşak geçişle
    n=len(x);a=int(n*.42);W=int(.10*SR);b=(9,0,0);r=x[a:a+W]
    for e in range(int(n*.72),n-W-int(.05*SR),7):
        s=x[e:e+W];d=np.sum((r-s)**2)/(np.sum(r*r)+np.sum(s*s)+1e-12)
        if d<b[0]:b=(d,a,e)
    d,a,e=b;y=x[:e+W].copy();w=.5-.5*np.cos(np.pi*np.arange(W)/W)
    # [a,e) döngüsü: e-W..e, a-W..a ile karışır
    y[e-W:e]=x[e-W:e]*(1-w)+x[a-W:a]*w;y=np.concatenate([y[:e],y[a:a+int(.06*SR)]]);return y,a/SR,e/SR,d
def yaz(ad,P,br):
    o=np.concatenate(P);o16=(np.clip(o,-1,1)*32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-codec:a','libmp3lame','-b:a',br,f'{OUT}/{ad}.mp3'],input=o16)
X={}
for k,(z,L) in J['P'].items():
    P=[];I=[];t=0;L=[(n,f) for n,f in L if not(k=='piyano' and n>90) and not(k=='klarnet' and n>88) and not(k=='keman' and n==60)]
    YM=[round((f0((lambda q:q[bas(q):][int(.08*SR):int(2*SR)])(oku(O+KL[z]+f)),n)-n*100)/1200)*1200 for n,f in L];ok=sorted(YM)[len(YM)//2]
    for n,f in L:
        n+=ok//100;x=oku(O+KL[z]+f);x=x[bas(x):][:int(SR*(SUR[k]+.6))]
        p=n*100+(f0(x[int(.08*SR):],n)-n*100+600)%1200-600;p=ince(x[int(.06*SR):int((.8 if k=='kontrbasp' else 2.4)*SR)],p);hi=x
        e=x[int(.1*SR):int(.9*SR)];g=.12/np.sqrt((e**2).mean()+1e-9) if k in DONGU else .16/np.sqrt((x[:int(.35*SR)]**2).mean()+1e-9);x=x*g
        la=lb=0;d=0
        if k in DONGU:x,la,lb,d=dongu(x[:int(SR*SUR[k])]);p=ince(x[int(.25*SR):int(1.6*SR)] if k in('keman','viyolonsel') else x[int(la*SR):int(lb*SR)],p)
        else:
            x=x[:int(SR*SUR[k])];q=int(.35*SR);x[-q:]*=np.cos(np.linspace(0,np.pi/2,q))**2
        m=np.abs(x).max()
        if m>.97:x*=.97/m
        P+=[x,np.zeros(int(.12*SR))];I.append([round(p),round(t,4),round(len(x)/SR,4)]+([round(la,4),round(lb,4)] if la else []));print(k,n,'fark',round(p-n*100),'döngü',round(d,3),'kısma' if m>.97 else '')
        t=sum(map(len,P))/SR
    yaz(k,P,'64k' if k!='piyano' else '72k');X[k]=I
P=[];I={};t=0
V=dict(J['D'])
D={k:[O+'VCSL/'+f for f in L] for k,L in V.items()}
W=O+'world-percussion/samples/Darbuka/'
D.update({'darD':[W+f'doom_01_0{i}.flac' for i in(2,5)],'darT':[W+f'tak_02_0{i}.flac' for i in(1,4)],'darK':[W+f'pa_03_0{i}.flac' for i in(1,4)]})
UZ={'parZ':1.2,'orkZ':1.8,'ucgen':1.4,'basD':1.0,'cerD':.9,'cerT':.6}
for k,L in D.items():
    I[k]=[]
    for f in L:
        x=oku(f);x=x[bas(x,.05):][:int(SR*UZ.get(k,.5))];q=int(len(x)*.4);x[-q:]*=np.cos(np.linspace(0,np.pi/2,q))**2;x*=.9/np.abs(x).max()
        P+=[x,np.zeros(int(.12*SR))];I[k].append([round(t,4),round(len(x)/SR,4)]);t=sum(map(len,P))/SR
yaz('vur',P,'96k');X['vur']=I
json.dump(X,open(OUT+'/dizin.json','w'),separators=(',',':'))
print({os.path.basename(f):os.path.getsize(f)//1024 for f in sorted(glob.glob(OUT+'/*'))},sum(os.path.getsize(f) for f in glob.glob(OUT+'/*'))//1024,'KB')
