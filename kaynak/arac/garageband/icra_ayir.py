# kullanım: icra_ayir.py NO uzun_kayıt [lead]  → /mnt/user-data/outputs/icra_hq/<anahtar>.m4a (256k). Davulu ekler, dinamiği bozmadan tek katsayıyla yükseltir.
import json,subprocess,os,re,sys,numpy as np
from scipy.io import wavfile
SR=44100;W='/home/claude/w/';no,F=sys.argv[1:3];C='/mnt/user-data/outputs/icra_hq/';os.makedirs(C,exist_ok=True);os.makedirs('/tmp/gb',exist_ok=True)
Y=json.load(open(W+f'arac/garageband/toplu/icra_yer{no}.json'))['parca'];D=json.load(open(W+'site/ornek/dizin.json'))['vur'];oku=lambda f,ch:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-map','0:a:0','-f','f32le','-ac',str(ch),'-ar',str(SR),'-'],capture_output=True).stdout,'f4').reshape(-1,ch)
V=oku(W+'site/ornek/vur.mp3',1)[:,0];H=oku(F,2);L=.25
for k,(o,s,c,vu) in Y.items():
    g=np.array(H[int((o-L)*SR):int((o+s+3.3)*SR)],float);n=len(g);d=np.zeros((n,2));q={}
    for x,a,v in vu:
        E=D.get(a)
        if not E:continue
        i=q[a]=q.get(a,-1)+1;b,l=E[i%len(E)];z=int((x+L)*SR);p=V[int(b*SR):int((b+l)*SR)][:max(0,n-z)]*v;y=.56 if a[-1]=='D' else .45
        d[z:z+len(p),0]+=p*y*1.4;d[z:z+len(p),1]+=p*(1-y)*1.4
    rg=np.sqrt((g**2).mean());rd=np.sqrt((d**2).mean())
    if rd:
        e=d.copy()
        for t,f in((.031,.28),(.047,.22),(.083,.14),(.121,.09)):w=int(t*SR);e[w:]+=d[:-w,::-1]*f
        g+=e*(rg/rd*(.38 if k.startswith('yerli') else .32))
    w=np.where(abs(g).max(1)>10**(-60/20)*abs(g).max())[0][-1];g=g[:min(n,w+int(.5*SR))];f=int(1.1*SR);g[-f:]*=np.linspace(1,0,f)[:,None]**1.5
    wavfile.write('/tmp/gb/i.wav',SR,(g/abs(g).max()*.9*32767).astype('i2'));t=subprocess.run(['ffmpeg','-i','/tmp/gb/i.wav','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',t)[-1])
    subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/gb/i.wav','-af',f'volume={min(9,-18-I)}dB,alimiter=limit=0.84:attack=8:release=160:level=0','-ar','44100','-c:a','aac','-b:a','256k','-movflags','+faststart',f'{C}{k}.m4a'],check=True);print(k,round(len(g)/SR),'sn',round(-18-I,1),'davul' if rd else '')
