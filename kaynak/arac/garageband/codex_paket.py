# Bütün GarageBand parçalarını tek tek MIDI olarak ayırır: Codex / başka biri kontrol edip yeniden kaydedebilsin diye
import json,mido,glob,os,re,csv,collections,unicodedata,sys,shutil
W='/home/claude/w/arac/garageband/';T=W+'toplu/';C='/mnt/user-data/outputs/codex/Codex için/';shutil.rmtree(C,ignore_errors=True)
A={k.split('/')[-1].rsplit('.',1)[0]:v for k,v in json.load(open('/tmp/gb/adlar.json')).items()}
ST={v[2:]:A[v]['ad'] for v in A if v.startswith('s_')}
def tem(x):
    x=unicodedata.normalize('NFC',x).replace(', ',' - ').replace('’','').replace("'",'').replace('“','').replace('”','').replace('–','-');x=re.sub(r'[^\w .\-]',' ',x);return re.sub(r'\s+',' ',x).strip(' .')[:90]
def ad(k): # mac_paket.py ile aynı adlandırma
    if k.startswith('yerli_'):return'2 Yemek müziği yerli',A[k[6:]]['ad'],''
    if k.startswith('y_'):
        return'3 Yemek müziği yabancı',(A[k]['ad'] if k in A else B[k[2:]]),''
    if k.startswith('s_'):h=k.endswith('_h');return'5 Film fon müzikleri','Film fonu '+ST[k[2:-2] if h else k[2:]]+(' hüzünlü' if h else ''),''
    if k.startswith('n_'):return'1 Osmanlı ve Türk müziği',A[k]['ad'],A[k]['kim']
    b=A[k];kim=b['kim'] or b['alt'].split(',')[0].split('.')[0];g='4 Dünya ve eski ezgiler';i=int(k[1:]) if re.match(r'e\d+$',k) else None
    if i is not None and i<55 or k in('c_davet_saray','c_aziziye_marsi','c_sultan_polka','c_sultan_arp','c_rossini_sultan') or 'Osmanlı' in b['kim'] or 'padişah' in b['kim']:g='1 Osmanlı ve Türk müziği'
    return g,b['ad'],kim
s=open('/home/claude/w/site/nota_yemek.js').read();B={m[0]:m[1] for m in re.findall(r'"([a-z_0-9]+)":\{"ad":"([^"]+)"',s)}
P=[]
for no in range(1,16):
    d=json.load(open(T+f'yer{no}.json'));pan={a:p for a,p,_ in d['iz']};M=mido.MidiFile(T+f'atlas{no}.mid')
    for k,(o,u,c,v) in d['parca'].items():P.append((k,M,o,u,pan,bool(v)))
M=mido.MidiFile('/mnt/user-data/uploads/Music/yerli_liste.mid')
for k,(o,u,h) in json.load(open(W+'yer.json')).items():P.append(('yerli_'+k,M,o,u if u<o or u<400 else u,{},True))
import klasik_ayir_ad as KA
for no in(1,2):
    d=json.load(open(T+f'klasik_yer{no}.json'));pan={a:p for a,p in d['iz']};M=mido.MidiFile(f'/mnt/user-data/outputs/klasik{no}b.mid')
    for k,(o,u,c,v) in d['parca'].items():P.append(('k_'+k,M,o,u,pan,False))
cache={}
def izler(M):
    if id(M) not in cache:
        L=[]
        for t in M.tracks:
            x=0;E=[];ad='';
            for m in t:
                x+=m.time
                if m.type=='track_name':ad=m.name
                elif not m.is_meta and m.type!='program_change':E.append((x,m))
                elif m.type=='program_change':pr=m.program;ch=m.channel
            if E:L.append((ad,pr,E))
        cache[id(M)]=L
    return cache[id(M)]
S=collections.defaultdict(list)
for q in P:
    k=q[0]
    if k.startswith('k_'):g='6 Klasikler GarageBand icrası';n=KA.AD[k[2:]].replace('’','');S[g].append((n,'',k,q));continue
    g,a,kim=ad(k)
    if re.match('Besteci padi|Kadın best|Eski Osm|Sarayın|.*ustaları|.*devri$|Doğu.nun|Besteci kral',kim):kim=''
    S[g].append((a,kim,k,q))
R=[];uz=0
for g in sorted(S):
    os.makedirs(C+g,exist_ok=True);gor=set()
    for a,kim,k,(_,M,o,u,pan,vur) in sorted(S[g],key=lambda x:(x[0],x[1],x[2])):
        n=a if g[0]=='6' else tem(a+(' - '+kim if kim and kim.split()[-1] not in a else ''));m=n;i=2
        while m.lower() in gor:m=f'{n} {i}';i+=1
        gor.add(m.lower());a0=round((o-.45)*960);a1=round((o+u+2.5)*960);kay=round(o*960)-1920;Y=mido.MidiFile(ticks_per_beat=480);cal=[];nt=0
        for ad_,pr,E in izler(M):
            I=[(x,e) for x,e in E if a0<=x<=a1]
            if not any(e.type=='note_on' and e.velocity for x,e in I):continue
            t=mido.MidiTrack();c=len(Y.tracks);c=c if c<9 else c+1;t.append(mido.MetaMessage('track_name',name=ad_))
            if not Y.tracks:t.append(mido.MetaMessage('set_tempo',tempo=500000))
            t.append(mido.Message('program_change',channel=c,program=pr));bas=[]
            pb=[e for x,e in E if x<a0 and e.type=='pitchwheel']
            if pb:bas.append((max(0,a0-kay),pb[-1]))
            p=0
            for x,e in bas+[(max(0,x-kay),e) for x,e in I]:t.append(e.copy(channel=c,time=x-p));p=x;nt+=e.type=='note_on' and e.velocity>0
            Y.tracks.append(t);cal.append(ad_+(f' (pan {pan[ad_]})' if ad_ in pan else ''))
        Y.save(f'{C}{g}/{m}.mid');uz+=u
        R.append([g,m+'.mid',m+'.m4a','%d:%02d'%divmod(round(u),60),'; '.join(cal),'evet' if vur else 'hayır',nt])
with open(C+'LISTE.csv','w',encoding='utf-8-sig',newline='') as f:w=csv.writer(f);w.writerow(['Klasör','Nota (MIDI)','Şimdiki ses kaydı','Süre','Çalgılar ve sağ-sol yerleşimi (0 sol, 64 orta, 127 sağ)','Vurmalı ayrıca eklendi mi','Nota sayısı']);w.writerows(R)
print(len(R),round(uz/3600,1),'saat',{g:len(v) for g,v in S.items()});json.dump(R,open('/tmp/codex_r.json','w'),ensure_ascii=False)
