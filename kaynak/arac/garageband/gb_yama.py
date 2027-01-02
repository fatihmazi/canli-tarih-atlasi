# site/gb/*.m4a kayıtlarını siteye bağlar; kayıt yoksa ya da açılamazsa eski sentez çalar. Yeniden çalıştırılabilir.
import json,glob,os,re
W='/home/claude/w/';T=W+'arac/garageband/toplu/';M={}
for f in sorted(glob.glob(T+'yer*.json')):
    for k,(o,s,c,v) in json.load(open(f))['parca'].items():
        if os.path.exists(f'{W}site/gb/{k}.m4a'):M[k]=[round(s),', '.join(c)+(', vurmalı' if v else '')]
for f in sorted(glob.glob(T+'klasik_yer*.json')):# klasik_icra.py
    for k,(o,s,c,v) in json.load(open(f))['parca'].items():
        k='k_'+k;C=[]
        for x in c:
            x={'Keman':'yaylılar','Keman 2':'yaylılar','Viyola':'yaylılar','Cello':'yaylılar','Bas yaylilar':'yaylılar','Flut':'flüt'}.get(x,x.lower())
            if x not in C:C.append(x)
        if os.path.exists(f'{W}site/gb/{k}.m4a'):M[k]=[round(float(__import__('subprocess').check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{W}site/gb/{k}.m4a']))),', '.join(C)]
if os.path.exists(T+'icra_hazir.json'):
    for k,z in json.load(open(T+'icra_hazir.json')).items():
        if k in M:M[k][0]=z # yeni icranın süresi
for a,b in json.load(open(T+'ayni.json')).items():
    if b in M:M[a]=[*M[b],b]
open(W+'site/gb.js','w').write("/* GarageBand ile çalınan kayıtlar: [süre, çalgılar, dosya adı farklıysa o ad] */\nwindow.GBK="+json.dumps(M,ensure_ascii=False,separators=(',',':'))+";\nwindow.GBU=k=>{const g=window.GBK[k];return g?'gb/'+(g[2]||k)+'.m4a':''};\n")
def yama(p,L):
    if p=='muzikler.js' and 'b.kyt' in open(W+'site/'+p).read():return # yamalar uygulanmış, sonra elle geliştirilmiş
    s=open(W+'site/'+p).read();n=0
    for a,b in L:
        if b in s:continue
        if s.count(a)!=1:print('atlandı (sonradan değişmiş)',p,a[:60]);continue
        s=s.replace(a,b);n+=1
    open(W+'site/'+p,'w').write(s);print(p,n)
yama('ses.js',[
("let au=null,akz=null,kay=null,bekci=0,degisti=null;","/* bilgisayar yerine GarageBand kaydı: gb.js. Açılamazsa bu dosyadaki sentez çalar */\nconst GBO={},gbAn=(g,s,m)=>{const q=g&&g.dag;return q?q.t=='e'?'e'+q.i:q.ek!=null?'e'+q.ek:q.nota?(window.GBK&&GBK['c_'+q.nota]?'c_':'n_')+q.nota:'':g?EK.indexOf(g)<0?'':'e'+EK.indexOf(g):'s_'+s+(m=='huzun'?'_h':'')},gbK=(m,e)=>{if(!window.GBK)return null;const[g,s]=say(m,e),k=gbAn(g,s,m);if(!k||!GBK[k])return null;const o=GBO[k]||(GBO[k]={gb:k,u:GBU(k),kt:'GarageBand ile çalındı',bas:0,ses:0,ad:g?g[0]:'',kim:g?g[1]:''});return o.bozuk?null:o};\nlet au=null,akz=null,kay=null,bekci=0,degisti=null;"),
("const k=m?kaydi(e):null;if(k){","const k=m?kaydi(e)||gbK(m,e):null;if(k){"),
("dag:k.dag}}const[g,s]=say(1,e),q=ST[s];","dag:k.dag}}const[g,s]=say(1,e),q=ST[s];{const k=gbK(e.s.muzik,e);if(k)return{tur:'GarageBand ile çalındı',gb:k.gb,no:g?EK.indexOf(g):Object.keys(ST).indexOf(s),ad:k.ad,kim:k.kim,dag:g&&g.dag,calgi:GBK[k.gb][1].split(', ')}}"),
])
yama('muzikler.js',[
("gercek=q=>q.t=='k'||(q.t=='b'||q.t=='d')&&!!q.u","gercek=q=>!!q.u"),
("const kim=q=>q.t=='s'?'s:'+q.s+(q.tohum||''):q.t=='e'||q.ek!=null?'e:'+(q.ek??q.i):q.u?'u:'+q.u:'n:'+q.nota","const kim=q=>q.t=='s'?'s:'+q.s+(q.tohum||''):q.t=='e'||q.ek!=null?'e:'+(q.ek??q.i):q.nota?'n:'+q.nota:'u:'+q.u"),
("?'s:'+m[1]","?'s:'+m[1]") if False else ("o={...q,b:null,tohum:m[2]","o={...q,b:null,u:'',gb:0,tohum:m[2]"),
("/* haritada gösterilecek yaklaşık yıl, bilinmiyorsa null */","/* GarageBand kaydı olan parçalar kayıttan çalar */\nfunction gbBagla(){if(!window.GBK)return;const f=(q,k)=>{const g=GBK[k];if(!q.u&&q.nota==k&&NOTA.bilgi[k]&&NOTA.bilgi[k].gbo){q.u='./yerli/'+k+'.mp3';q.gb=k}else if(g&&!q.u){q.u=GBU(k);q.gb=k;q.sure=g[0];if(q.t=='s')q.alt=BAS(g[1])}};L.e.forEach(q=>f(q,'e'+q.i));L.s.forEach(q=>f(q,'s_'+q.s));for(const t of['b','d'])for(const g of L[t])for(const q of g.E)q.ek!=null?f(q,'e'+q.ek):q.nota&&['','n_','c_','y_'].forEach(o=>f(q,o+q.nota))}\n/* haritada gösterilecek yaklaşık yıl, bilinmiyorsa null */"),
(",yil:'',sure:120}))}\n",",yil:'',sure:120}));gbBagla()}\n"),
("q.gb?'Nota: '+NOTA.bilgi[q.gb].kt:q.nota?","q.gb&&NOTA.bilgi[q.gb]?'Nota: '+NOTA.bilgi[q.gb].kt:q.nota?"),
("el('p',q.gb?GBA(q.gb):NOTA.bilgi[q.nota].o)","el('p',q.gb?GBA(q.nota||q.gb,q.gb):NOTA.bilgi[q.nota].o)"),
("const GBA=k=>{const b=NOTA.bilgi[k];","const GBA=(k,y)=>{const b=NOTA.bilgi[k];if(y!=k&&window.GBK&&GBK[y])return b.o.replace(/ (Gerçek çalgı kaydı|Bilgisayar sesi|Çalgıların hepsi)[\\s\\S]*$/,'')+' GarageBand ile çalındı: '+GBK[y][1]+'.';"),
("function hata(){if(!cal||!gercek(cal)||!sur)return;","function hata(){if(!cal||!gercek(cal)||!sur)return;if(cal.gb&&(cal.nota||cal.ek!=null||/^[es]$/.test(cal.t))){const q=cal;if(au){au._q=null;au.pause()}clearTimeout(bcz);q.u='';q.gb=0;oynat(q,0);return}"),
])
s=open(W+'site/index.html').read()
if 'src="gb.js"' not in s:s=s.replace('<script src="ses.js"></script>','<script src="gb.js"></script><script src="ses.js"></script>',1);open(W+'site/index.html','w').write(s)
print(len(M),'kayıt bağlı')
