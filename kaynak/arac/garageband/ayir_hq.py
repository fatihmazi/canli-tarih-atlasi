import json,subprocess,numpy as np
from scipy.io import wavfile
SR=44100;F='/mnt/user-data/uploads/Music/GarageBand/yerli_liste_gb.m4a';Y=json.load(open('/home/claude/w/arac/garageband/yer.json'));D=json.load(open('/home/claude/w/site/ornek/dizin.json'))['vur'];_,V=wavfile.read('/tmp/gb/vur.wav');V=V/32768
VR=['kudD','kudT','kudK','benD','benT','defD','defT','parZ','davD','davT','nakD','nakT','mehZ','tram','tramH','basD','orkZ','ucgen','kos','taiko','kakko','soko','tahta','tefD','tefT','cerD','cerT','darD','darT','darK']
ES={'kudD':'cerD','kudT':'cerT','kudK':'cerT','benD':'cerD','benT':'cerT','defD':'cerD','defT':'cerT','davD':'basD','davT':'cerT','tefD':'darD','tefT':'darT','cerD':'cerD','cerT':'cerT','parZ':'parZ','basD':'basD','tram':'tram','darD':'darD','darT':'darT','darK':'darK'}
import sys,os;os.makedirs('/tmp/gb/cik',exist_ok=True);R=[]
for ad,(o,s,h) in Y.items():
    raw=subprocess.run(['ffmpeg','-v','error','-ss',str(o-.02),'-t',str(s+3.5),'-i',F,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
    g=np.frombuffer(raw,'f4').reshape(-1,2).astype(float).copy();n=len(g);d=np.zeros((n,2));b=[x for x in json.load(open(f'/home/claude/w/site/yemek/{ad}.json'))['b'] if x['c']=='vur']
    for b in b:
        x=0.02;q=0
        for i in range(0,len(b['o']),4):
            x+=b['o'][i]/200;k=ES.get(VR[int(b['o'][i+2])])
            if not k:continue
            L=D[k];a,l=L[q%len(L)];q+=1;p=V[int(a*SR):int((a+l)*SR)]*b['o'][i+3]/100;z=int(x*SR);p=p[:max(0,n-z)];yon=.56 if VR[int(b['o'][i+2])][-1]=='D' else .44
            d[z:z+len(p),0]+=p*yon*1.4;d[z:z+len(p),1]+=p*(1-yon)*1.4
    rg=np.sqrt((g**2).mean());rd=np.sqrt((d**2).mean())
    if rd:
        # yumuşak oda: kısa yankı
        e=d.copy()
        for t,k in((.031,.28),(.047,.22),(.083,.14),(.121,.09)):
            w=int(t*SR);e[w:]+=d[:-w,::-1]*k
        d=e*(rg/rd*.38)
    m=g+d;f=int(2.5*SR);m[-f:]*=np.linspace(1,0,f)[:,None]**1.5;m*=.9/abs(m).max();wavfile.write('/tmp/gb/ty.wav',SR,(m*32767).astype('i2'))
    subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/gb/ty.wav','-af','loudnorm=I=-17:TP=-1.5','-ar','44100','-c:a','aac','-b:a','256k','-movflags','+faststart',f'/tmp/hq/yerli_{ad}.m4a'],check=True);R.append((ad,round(n/SR),round(float(rg),3),round(float(rg/ (abs(g).max() or 1)),3)))
print(R)
