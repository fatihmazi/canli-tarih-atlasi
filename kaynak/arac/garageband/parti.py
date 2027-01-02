# tek tek MIDI'leri (codex_paket.py) sıraya göre en çok ~55 dakikalık parti projelerine dizer
import glob,mido,csv,os,shutil,math,unicodedata
K='/mnt/user-data/outputs/codex/Codex için/';D='/mnt/user-data/outputs/codex2/Partiler/';shutil.rmtree('/mnt/user-data/outputs/codex2',ignore_errors=True);os.makedirs(D)
L={(r['Klasör'],r['Nota (MIDI)'][:-4]):r for r in csv.DictReader(open(K+'LISTE.csv',encoding='utf-8-sig'))}
kl=sorted({k for k,_ in L});Z=[];ms=lambda x:'%d:%06.3f'%divmod(round(x,3),60)
ANT='Hurri|Seikilos|Delfi|Mesomedes|Orestes|Zenon|Oksirinkos|Dunhuang|Şukoşi|Hildegard|Como Poden|Dies Irae|Aslan Yürekli'.split('|')
def grup(ad,sec):
    E=[k for k in L if sec(k)];P=[[]];t=0
    for k in E:
        a,b=L[k]['Süre'].split(':');s=int(a)*60+int(b)+9
        if t+s>3300 and P[-1]:P.append([]);t=0
        P[-1].append(k);t+=s
    for i,p in enumerate(P,1):Z.append((ad+(f' {i}' if len(P)>1 else ''),p))
ant=lambda k:k[0][0]=='4' and any(a in k[1] for a in ANT)
grup('Türk, yemek müziği',lambda k:k[0][0]=='2');grup('Antik ve Orta Çağ',ant);grup('Osmanlı ve Türk',lambda k:k[0][0]=='1')
grup('Dünya ezgileri',lambda k:k[0][0]=='4' and not ant(k));grup('Yemek müziği yabancı',lambda k:k[0][0]=='3');grup('Film fonları',lambda k:k[0][0]=='5')
R=[]
for no,(ad,p) in enumerate(Z,1):
    EV={};PR={};off=2.
    for k in p:
        M=mido.MidiFile(K+k[0]+'/'+k[1]+'.mid');son=0;ilk=9e9
        for t in M.tracks:
            x=0;n=t.name;bend=False
            E=EV.setdefault(n,[]);kay=round((off-2)*960)
            for m in t:
                x+=m.time
                if m.type=='program_change':PR[n]=m.program;E.append((max(0,kay+1400),-1,mido.Message('pitchwheel',pitch=0)))
                elif not m.is_meta:
                    E.append((kay+x,{'note_off':0,'pitchwheel':1,'control_change':1}.get(m.type,2),m))
                    if m.type=='note_on' and m.velocity:ilk=min(ilk,x/960)
                    if m.type in('note_off','note_on'):son=max(son,x/960)
        r=L[k];R.append([f'{no:02d}',k[0],k[1],ms(off-2+ilk-.25),ms(off-2+ilk),ms(off-2+son),r['Vurmalı ayrıca eklendi mi'],r['Çalgılar ve sağ-sol yerleşimi (0 sol, 64 orta, 127 sağ)']]);off=float(math.ceil(off-2+son+7))+2
    Y=mido.MidiFile(ticks_per_beat=480)
    for c,(n,E) in enumerate(EV.items()):
        ch=c if c<9 else c+1;assert ch<16,(no,len(EV));t=mido.MidiTrack();Y.tracks.append(t);t.append(mido.MetaMessage('track_name',name=n))
        if not c:t.append(mido.MetaMessage('set_tempo',tempo=500000))
        t.append(mido.Message('program_change',channel=ch,program=PR[n]));q=0
        for a,_,m in sorted(E,key=lambda e:e[:2]):t.append(m.copy(channel=ch,time=a-q));q=a
    f=f'Parti {no:02d} - {ad.replace(",","")}';Y.save(D+f+'.mid');print(f,len(p),'eser',round(Y.length/60),'dk',len(EV),'kanal')
with open(D+'PARTILER.csv','w',encoding='utf-8-sig',newline='') as g:w=csv.writer(g);w.writerow(['Parti','Klasör','Eser (dosya adı)','Kesim başı','İlk nota','Son nota','Vurmalı sonradan eklenecek','Çalgılar ve yerleşim (pan: 0 sol, 64 orta, 127 sağ)']);w.writerows(R)
# denetim: parti dosyasındaki nota sayısı = tek tek dosyaların toplamı
say=lambda f:sum(m.type=='note_on' and m.velocity>0 for t in mido.MidiFile(f).tracks for m in t)
a=sum(say(f) for f in glob.glob(D+'*.mid'));b=sum(say(K+k+'/'+n+'.mid') for k,n in L if k[0]!='6');print(len(R),'eser; nota',a,b)
