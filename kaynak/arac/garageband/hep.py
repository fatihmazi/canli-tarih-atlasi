import json,mido,glob
T=lambda s:round(s*960);PG=[24,25,46,73,40,48,71,32];AD=['Klasik gitar','Akustik gitar','Arp','Flut','Keman','Yaylilar','Klarnet','Bas']
Y=json.loads('{}');off=2.0;EV=[[] for _ in PG];yer={}
L=['uskudar','gesi','harmandali','gulnihal']+[f.split('/')[-1][:-5] for f in sorted(glob.glob('/home/claude/w/site/yemek/*.json'))]
gor=set()
for ad in L:
    if ad in gor:continue
    gor.add(ad);d=json.load(open(f'/home/claude/w/site/yemek/{ad}.json'));B=d['b'];k=[b['c'] for b in B]
    if not set(k)&{'ud','baglama','tanbur','kanun','kemence','kaval'}:continue
    kul=set();son=0;harita={}
    for b in B:
        c=b['c']
        if c=='vur':continue
        t={'ud':0,'tanbur':0,'baglama':1,'lavta':1,'kanun':2,'santur':2,'ney':3,'kaval':3,'kemence':4,'kemane':4,'karkemence':4,'keman':4,'klarnet':6,'zurna':6,'dem':5}[c]
        if t in kul:t={0:7,1:7,2:1,4:5,6:4,5:None}.get(t)
        if t is None or t in kul:print('atlandı',ad,c);continue
        kul.add(t);harita[c if c not in harita else c+'2']=AD[t]
        x=0;N=[]
        for i in range(0,len(b['o']),4):x+=b['o'][i]/200;N.append([x,b['o'][i+1]/200,b['o'][i+2],b['o'][i+3]/100])
        for i,(s,u,cc,v) in enumerate(N):
            n=round(cc/100);pb=round((cc-n*100)/200*8192)
            if i+1<len(N) and N[i+1][0]>s+.01:u=min(u,N[i+1][0]-s-.004)
            g=150*min(1.25,b['g']/.34)
            EV[t]+=[(T(off+s)-2,0,'b',pb),(T(off+s),1,'n',n,max(22,min(118,round(v*g)))),(T(off+s+max(.05,u)),-1,'f',n)];son=max(son,s+u)
    yer[ad]=[off,son,harita];off=round(off+son+5)+0.0
M=mido.MidiFile(ticks_per_beat=480)
for t,E in enumerate(EV):
    q=mido.MidiTrack();M.tracks.append(q);q.append(mido.MetaMessage('track_name',name=AD[t]))
    if not t:q.append(mido.MetaMessage('set_tempo',tempo=500000))
    q.append(mido.Message('program_change',channel=t,program=PG[t]));E.sort(key=lambda e:(e[0],e[1]));p=0
    for e in E:
        z=max(p,e[0]);m=mido.Message('pitchwheel',channel=t,pitch=e[3]) if e[2]=='b' else mido.Message('note_on',channel=t,note=e[3],velocity=e[4]) if e[2]=='n' else mido.Message('note_off',channel=t,note=e[3]);q.append(m.copy(time=z-p));p=z
M.save('/mnt/user-data/outputs/yerli_liste.mid');json.dump(yer,open('/tmp/gb/yer.json','w'),ensure_ascii=False);print(len(yer),M.length/60,[len(e) for e in EV])
