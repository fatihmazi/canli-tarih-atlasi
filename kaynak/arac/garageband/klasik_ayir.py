# klasik kayıtlarını keser: site/gb/k_<ad>.m4a (96k) + Mac klasörü için 256k. Ses yüksekliği tek katsayıyla ayarlanır, dinamik bozulmaz
import json,subprocess,os,re,numpy as np,scipy.signal as sg
from scipy.io import wavfile
SR=44100;W='/home/claude/w/';HQ='/mnt/user-data/outputs/klasik_hq/';os.makedirs(HQ,exist_ok=True)
AD={'gymno1':'Gymnopédie No. 1 - Erik Satie','ayisigi1':'Ay Işığı Sonatı 1. bölüm - Beethoven','traumerei':'Düş (Träumerei) - Schumann','elise':'Elise’ye (Für Elise) - Beethoven','patetik2':'Patetik Sonat 2. bölüm - Beethoven','nocturne92':'Nocturne Op. 9 No. 2 - Chopin','prelud_mi':'Mi Minör Prelüd - Chopin','clair':'Clair de Lune - Debussy','cello1':'Çello Süiti 1 Prelüd gitarla - Bach','kanon':'Kanon - Pachelbel','air':'Sol Teli Üzerine Arya - Bach','kis2':'Dört Mevsim Kış 2. bölüm - Vivaldi','avemaria':'Ave Maria - Schubert','serenat':'Serenat - Schubert','ninni':'Ninni - Brahms','largo':'Yeni Dünya Senfonisi Largo - Dvořák'}
R=np.random.default_rng(3);n=int(1.7*SR);ir=R.normal(size=(n,2))*np.exp(-np.arange(n)/SR*6.9/1.7)[:,None]
b,a=sg.butter(2,[250,4500],'band',fs=SR);ir=sg.lfilter(b,a,ir,axis=0);ir[:int(.012*SR)]=0;ir/=np.sqrt((ir**2).sum(0))
for no in(1,2):
    Y=json.load(open(W+f'arac/garageband/toplu/klasik_yer{no}.json'))['parca']
    H=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'/mnt/user-data/uploads/Music/GarageBand/klasik{no}b.m4a','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,'f4').reshape(-1,2)
    for k,(o,s,c,_) in Y.items():
        g=np.array(H[int((o-.25)*SR):int((o+s+2.5)*SR)],float)
        if k=='cello1':g+=.28*np.stack([sg.fftconvolve(g[:,i],ir[:,i])[:len(g)] for i in(0,1)],1)
        # sondaki sessizliği at
        e=np.where(abs(g).max(1)>10**(-62/20)*abs(g).max())[0][-1];g=g[:min(len(g),e+int(.6*SR))]
        f=int(.9*SR);g[-f:]*=np.linspace(1,0,f)[:,None]**1.5
        wavfile.write('/tmp/k.wav',SR,(g/abs(g).max()*.9*32767).astype('i2'))
        t=subprocess.run(['ffmpeg','-i','/tmp/k.wav','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',t)[-1])
        kz=min(-18-I,8) # tepe aşarsa yumuşak sınırlayıcı
        af=f'volume={kz}dB,alimiter=limit=0.84:attack=8:release=160:level=0'
        for hz,y in(('96k',W+f'site/gb/k_{k}.m4a'),('256k',HQ+AD[k].replace('’','')+'.m4a')):subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/k.wav','-af',af,'-ar','44100','-c:a','aac','-b:a',hz,'-metadata','title='+AD[k].split(' - ')[0],'-metadata','composer='+AD[k].split(' - ')[1],'-movflags','+faststart',y],check=True)
        print(k,round(len(g)/SR),'sn LUFS',I,'kazanç',round(kz,1))
