# kullanım: ayir_toplu.py NO kayıt.m4a  → site/gb/<anahtar>.m4a
import json,subprocess,sys,os,numpy as np
from scipy.io import wavfile
SR=44100;no,F=sys.argv[1:3];W='/home/claude/w/';Y=json.load(open(W+f'arac/garageband/toplu/yer{no}.json'))['parca'];D=json.load(open(W+'site/ornek/dizin.json'))['vur']
if not os.path.exists('/tmp/gb/vur.wav'):subprocess.run(['ffmpeg','-v','error','-y','-i',W+'site/ornek/vur.mp3','-ar','44100','-ac','1','/tmp/gb/vur.wav'])
_,V=wavfile.read('/tmp/gb/vur.wav');V=V/32768;C=os.environ.get('CIK',W+'site/gb/');os.makedirs(C,exist_ok=True);R=[]
bas=subprocess.run(['ffmpeg','-v','error','-i',F,'-f','f32le','-ac','2','-ar',str(SR),'/tmp/gb/ham'+no+'.f32','-y']);H=np.memmap('/tmp/gb/ham'+no+'.f32','f4','r').reshape(-1,2)
for ad,(o,s,cal,vu) in Y.items():
    a=int((o-.03)*SR);g=np.array(H[a:a+int((s+3.2)*SR)],dtype=float);n=len(g)
    if not n:R.append((ad,'BOŞ'));continue
    d=np.zeros((n,2));q=0
    for x,k,v in vu:
        L=D.get(k)
        if not L:continue
        b,l=L[q%len(L)];q+=1;z=int((x+.03)*SR);p=V[int(b*SR):int((b+l)*SR)][:max(0,n-z)]*v;y=.56 if k[-1]=='D' else .45
        d[z:z+len(p),0]+=p*y*1.4;d[z:z+len(p),1]+=p*(1-y)*1.4
    rg=np.sqrt((g**2).mean());rd=np.sqrt((d**2).mean())
    if rd:
        e=d.copy()
        for t,k in((.031,.28),(.047,.22),(.083,.14),(.121,.09)):
            w=int(t*SR);e[w:]+=d[:-w,::-1]*k
        d=e*(rg/rd*.34)
    m=g+d;f=int(2.8*SR);m[-f:]*=np.linspace(1,0,f)[:,None]**1.4;tp=abs(m).max()
    if tp<1e-4:R.append((ad,'SESSİZ'));continue
    m*=.9/tp;wavfile.write('/tmp/gb/t'+no+'.wav',SR,(m*32767).astype('i2'))
    subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/gb/t'+no+'.wav','-af','loudnorm=I=-17:TP=-1.5','-ar','44100','-c:a','aac','-b:a',os.environ.get('HIZ','72k'),'-movflags','+faststart',C+ad+'.m4a'],check=True)
    w=np.sqrt((g[:n//(SR//2)*(SR//2)].reshape(-1,SR//2,2)**2).mean((1,2)));bos=int((w[1:-7]<rg*.03).sum())
    R.append((ad,round(s),round(float(rg),3),bos))
print(R)
