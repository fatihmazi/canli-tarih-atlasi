import json,subprocess,numpy as np
SR=22050;F='/mnt/user-data/uploads/Music/GarageBand/yerli_liste_gb.m4a';Y=json.load(open('/tmp/gb/yer.json'))
for ad,c in(('gesi','baglama'),('gulnihal','tanbur'),('elif','kaval'),('cokertme','klarnet'),('uskudar','ud')):
    o,s,h=Y[ad];g=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(o),'-t',str(s),'-i',F,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout,'f4')
    b=[x for x in json.load(open(f'/home/claude/w/site/yemek/{ad}.json'))['b'] if x['c']==c][0];x=0;E={}
    for i in range(0,len(b['o']),4):
        x+=b['o'][i]/200;d=b['o'][i+1]/200;cc=b['o'][i+2]
        if d<.3:continue
        w=g[int((x+.07)*SR):int((x+d-.02)*SR)]
        if len(w)<4000:continue
        S=abs(np.fft.rfft(w*np.hanning(len(w)),1<<17));fr=np.fft.rfftfreq(1<<17,1/SR);best=[]
        for k in(1,2,3):
            f=440*2**((cc-6900)/1200)*k;m=(fr>f*2**(-70/1200))&(fr<f*2**(70/1200));j=np.argmax(S*m);best.append((S[j],1200*np.log2(fr[j]/f)))
        E.setdefault(round(cc%100),[]).append(max(best)[1])
    print(ad,c,{k:(len(v),round(float(np.median(v)),1)) for k,v in sorted(E.items())})
