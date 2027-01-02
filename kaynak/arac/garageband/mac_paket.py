# /tmp/hq/*.m4a → adlandırılmış klasörler (/mnt/user-data/outputs/atlas_muzik)
import json,os,re,subprocess,collections,unicodedata
A={k.split('/')[-1].rsplit('.',1)[0]:v for k,v in json.load(open('/tmp/gb/adlar.json')).items()}
C='/tmp/paket/Canlı Tarih Atlası Müzikleri/';S=collections.defaultdict(list)
ST={v[2:]:A[v]['ad'] for v in A if v.startswith('s_')}
def tem(x):
    x=unicodedata.normalize('NFC',x).replace(', ',' - ').replace('’','').replace("'",'').replace('“','').replace('”','').replace('–','-');x=re.sub(r'[^\w .\-]',' ',x);return re.sub(r'\s+',' ',x).strip(' .')[:90]
for f in sorted(os.listdir('/tmp/hq')):
    k=f[:-4]
    if k.startswith('yerli_'):
        b=A.get(k[6:]);g='2 Yemek müziği yerli';ad=b['ad'];kim=''
    elif k.startswith('y_'):b=A[k];g='3 Yemek müziği yabancı';ad=b['ad'];kim=''
    elif k.startswith('s_'):
        h=k.endswith('_h');ad='Film fonu '+ST[k[2:-2] if h else k[2:]]+(' hüzünlü' if h else '');g='5 Film fon müzikleri';kim=''
    elif k.startswith('n_'):b=A[k];g='1 Osmanlı ve Türk müziği';ad=b['ad'];kim=b['kim']
    else:
        b=A[k];ad=b['ad'];kim=b['kim'] or b['alt'].split(',')[0].split('.')[0];g='4 Dünya ve eski ezgiler'
        i=int(k[1:]) if re.match(r'e\d+$',k) else None
        if i is not None and i<55:g='1 Osmanlı ve Türk müziği'
        if k in('c_davet_saray','c_aziziye_marsi','c_sultan_polka','c_sultan_arp','c_rossini_sultan') or 'Osmanlı' in b['kim'] or 'padişah' in b['kim']:g='1 Osmanlı ve Türk müziği'
    if re.match('Besteci padi|Kadın best|Eski Osm|Sarayın|.*ustaları|.*devri$|Doğu.nun|Besteci kral',kim):kim=''
    S[g].append((ad,kim,f))
T=0
for g,L in S.items():
    os.makedirs(C+g,exist_ok=True);gor=set()
    for ad,kim,f in sorted(L):
        n=tem(ad+(' - '+kim if kim and kim.split()[-1] not in ad else ''));m=n;i=2
        while m.lower() in gor:m=f'{n} {i}';i+=1
        gor.add(m.lower());h=f'{C}{g}/{m}.m4a'
        subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/hq/'+f,'-c','copy','-movflags','+faststart','-metadata','title='+ad,'-metadata','artist='+(kim or 'Canlı Tarih Atlası'),'-metadata','album='+g[2:],h],check=True);T+=os.path.getsize(h)
    print(g,len(L),sorted(gor)[:6])
print(round(T/1e6),'MB')
