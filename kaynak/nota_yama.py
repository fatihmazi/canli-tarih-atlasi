#!/usr/bin/env python3
"""Notadan canlandırılanlar yaması. Kullanım: python3 nota_yama.py [site klasörü]
Yeni dosyalar: nota.js (çalgılar, künyeler), nota.json (23 parçanın çok sesli notası),
nota_yemek.js ve yemek/*.json (yemek müziği seçkileri). Bütün çalma motoru stereo olur.
Yeniden çalıştırılabilir: yama uygulanmışsa yalnız yeni dosyalar tazelenir.
Önce bütün eşleşmeler denetlenir, biri bile tutmazsa hiçbir dosya yazılmaz."""
import sys, shutil, pathlib, json
S = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/w/site')
KOD = pathlib.Path('/home/claude/w/nota_kod')
D = {}
def deg(dosya, eski, yeni, adet=1):
    s = D.get(dosya) or (S / dosya).read_text(encoding='utf-8')
    n = s.count(eski)
    assert n == adet, f'{dosya}: {adet} eşleşme beklenirken {n} bulundu: {eski[:90]!r}'
    D[dosya] = s.replace(eski, yeni)
def once(dosya, capa, yeni): deg(dosya, capa, yeni + capa)
def sonra(dosya, capa, yeni): deg(dosya, capa, capa + yeni)

YENI = ('nota.js', 'nota.json', 'nota_yemek.js')
for f in YENI: assert (KOD / f).exists(), f + ' yok'
assert len(list((KOD / 'yemek').glob('*.json'))) == 56
def dosyalar():
    for f in YENI: shutil.copy(KOD / f, S / f)
    (S / 'yemek').mkdir(exist_ok=True)
    for f in (KOD / 'yemek').glob('*.json'): shutil.copy(f, S / 'yemek' / f.name)
    (S / 'ornek').mkdir(exist_ok=True)
    for f in (KOD / 'ornek').iterdir(): shutil.copy(f, S / 'ornek' / f.name)
assert len(json.loads((KOD / 'nota.json').read_text())) == 23
if 'src="nota.js"' in (S / 'index.html').read_text(encoding='utf-8'):
    assert 'nkKapat' in (S / 'ses.js').read_text(encoding='utf-8') and 'yemAl' in (S / 'muzikler.js').read_text(encoding='utf-8'), 'yama yarım kalmış, ses.js ya da muzikler.js üzerine yazılmış'
    dosyalar(); print('yama zaten uygulanmış, yeni dosyalar tazelendi'); sys.exit()

# index.html
sonra('index.html', '<script src="besteci.js"></script>', '<script src="nota.js"></script><script src="nota_yemek.js"></script>')
once('index.html', '#mzc>small:empty{display:none}', '#mzc #mzy{opacity:.88;margin:2px 0;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}@media(max-height:620px){#mzc #mzy{display:none}}\n')

# ses.js: çok sesli parçalar kendi orkestrasıyla çalar
once('ses.js', 'function dongu(){if(!A||!mod)return;', "/* notadan canlandırılan çok sesli parçalar: nota.js */\nlet nko=null,nkt=0;const nkKapat=s=>{if(nko){nko.kapat(s);nko=null}};\n")
sonra('ses.js', 'function dongu(){if(!A||!mod)return;', "if(gun&&gun.nk){if(!nko){nkt=lst?lst.t0:A.currentTime+.2;nko=NOTA.cal(A,muz,gun.nk,nkt,lst?Math.max(0,A.currentTime+.15-lst.t0):0)}if(!lst&&A.currentTime-nkt>gun.nk.s+1.5){nkKapat(.1);return}nko.adim(A.currentTime+1.2);return}")
deg('ses.js', 'function listeDur(){if(!lst)return;lst=null;', 'function listeDur(){if(!lst)return;const dg=nko&&A.currentTime-lst.t0>=lst.sure-.1;lst=null;nkKapat(dg?.6:.1);')
deg('ses.js', 'if(x.g){gun=[...x.g];', 'if(x.g&&x.g.nk){gun=[...x.g];gun.nk=x.g.nk;sti=gun[6];lst={sure:gun.nk.s-.7}}else if(x.g){gun=[...x.g];')
sonra('ses.js', "if(an===muzik.an)return;if(m){listeDur();lstH&&lstH('film')}", 'nkKapat(.3);')
deg('ses.js', 'function gerilim(k){if(kay)k*=.35;', 'function gerilim(k){if(kay||gun&&gun.nk)k*=.35;')
once('ses.js', "return{tur:g?'Eski ezgi, bilgisayar çalıyor'", "if(g&&g.nk)return{tur:'Notasından canlandırıldı',no:-1,ad:g[0],kim:g[1],dag:g.dag,calgi:NOTA.calgilar(g.nk)};")

# ses.js stereo: her çalgının sahnede bir yeri olur, yankı iki yandan farklı gelir
s = D['ses.js']
a, b = s.index('function tel(t,f,g,c,hd=muz)'), s.index('/* ---- gerilim katmanı')
import re
bolge, n = re.subn(r'\bmuz\b', '(hh||muz)', s[a:b]); assert n >= 8, n
for eski, yeni in (('function calgi(c,t,f,s,g){', "function calgi(c,t,f,s,g){hh=yeri(/^(piyano|klavsen|arp)$/.test(c)?Math.max(-.5,Math.min(.5,Math.log2(f/262)*.22)):YR[c]||0);calgi0(c,t,f,s,g);hh=null}function calgi0(c,t,f,s,g){"), ('function vurus(k,t,g){', "function vurus(k,t,g){hh=yeri({T:.2,k:-.24,z:.34,s:-.16,t:.12,h:-.3}[k]||-.04);vurus0(k,t,g);hh=null}function vurus0(k,t,g){")):
    assert bolge.count(eski) == 1, eski
    bolge = bolge.replace(eski, yeni)
SAHNE = '''/* sahne düzeni: her çalgının soldan (-) sağa (+) bir yeri vardır. Aynı yerdeki çalgılar tek düğümü paylaşır, işlemciyi yormaz */
let hh=null;const PN={},YR={ud:-.5,lir:-.4,kopuz:-.3,baglama:-.3,tanbur:-.25,kanun:.5,guzheng:-.4,koto:-.42,sitar:-.2,gitar:-.34,banjo:.3,balalayka:-.35,buzuki:.35,ney:-.15,flut:.16,kaval:.25,aulos:.3,sheng:.3,saku:.25,duduk:-.15,zurna:-.3,klarnet:.34,blok:.3,rebap:.34,igil:.34,keman:-.42,yaylilar:-.3,boru:.2,trompet:.4,korno:-.42,org:.1,koro:0,akordeon:.35,elsaz:-.25,synth:0};
function yeri(p){if(!A.createStereoPanner)return muz;const q=Math.round(p*10)/10;if(!PN[q]){PN[q]=A.createStereoPanner();PN[q].pan.value=q;PN[q].connect(muz)}return PN[q]}
'''
D['ses.js'] = s[:a] + SAHNE + bolge + s[b:]
sonra('ses.js', 'muz.connect(g1);', "/* sağdan ve soldan farklı gecikmeyle dönen ilk yansımalar, mono hoparlörde ses kaybolmasın diye kısık */if(A.createStereoPanner)for(const[s,p]of[[.017,.8],[.025,-.8]]){const d=A.createDelay(.05),e=A.createGain(),q=A.createStereoPanner();d.delayTime.value=s;e.gain.value=.1;q.pan.value=p;muz.connect(d);d.connect(e);e.connect(q);q.connect(ana)}")

# muzikler.js: listeler, künye, harita yeri, sahnelere dağıtım
M = 'muzikler.js'
once(M, "f=='valse_davet'?'https://dergipark", "NOTA.bilgi[f]?NOTA.bilgi[f].u:")
deg(M, "q.nota?q.nota=='valse_davet'?", "q.nota?NOTA.bilgi[q.nota]?'Nota: '+NOTA.bilgi[q.nota].kt:q.nota=='valse_davet'?")
once(M, "const m=el('p');m.id='mzd';", "if(q.nota&&NOTA.bilgi[q.nota]){const o=el('small',NOTA.bilgi[q.nota].o);o.id='mzy';c.append(o)}\n ")
once(M, "if(msj&&cal===q)p.append(el('p',msj,'nt'));mini()}", "if(q.nota&&NOTA.bilgi[q.nota])p.insertBefore(el('p',NOTA.bilgi[q.nota].o),d);")
once(M, "{g:[q.ad,q.g,0,0,'','',/^(Gazi|Itri|Doğu)/", "BN[q.nota]&&BN[q.nota].b?NOTA.g(q,BN[q.nota]):")
once(M, 'const yer=q=>{', "const notaAl=()=>Promise.all([fetch('besteci_nota.json').then(r=>r.json()),fetch('nota.json').then(r=>r.ok?r.json():{}).catch(()=>({}))]).then(([a,b])=>Object.assign(a,b)),yemAl=q=>q.nota&&NOTA.bilgi[q.nota]&&NOTA.bilgi[q.nota].yem&&!BN[q.nota]?fetch('yemek/'+q.nota+'.json').then(r=>{if(!r.ok)throw new Error('nota yok');return r.json()}).then(o=>{BN[q.nota]=o}):0;\n")
sonra(M, 'const yer=q=>{', 'if(q.nota&&NOTA.bilgi[q.nota])return NOTA.bilgi[q.nota].yer;')
deg(M, "fetch('besteci_nota.json').then(r=>r.json()).then(o=>{BN=o})", 'notaAl().then(o=>{BN=o})', 2)
# yemek müziği notaları sırası gelince yüklenir, sıradaki parça önceden hazırlanır
deg(M, 'notaAl().then(o=>{BN=o})).then(gt)', 'notaAl().then(o=>{BN=o})).then(()=>yemAl(q)).then(gt)')
once(M, 'if(sur&&s&&s-t<20&&s-t>1){const n=sonraki();', "if(sur&&s&&s-t<20&&BN){const n=sonraki();if(n&&!gercek(n)){const y=yemAl(n);y&&y.catch(()=>{})}}\n ")
deg(M, 'if(!L.h)L.h=HZ.map(', 'if(!L.h)L.h=[...NOTA.liste,...HZ].map(')
deg(M, "const OSM=['Besteci padişahlar ve şehzadeler',", "const OSM=['Besteci padişahlar ve şehzadeler','Kadın besteciler, Osmanlı','Eski Osmanlı ustaları',")
deg(M, '!/^(Padişah|Besteci kr)/.test(g.ad)', '!/^(Padişah|Besteci kr|Sarayın)/.test(g.ad)')
deg(M, 'const e=Ses.esle(ev);if(!e||Ses.ozel(e))continue;', 'const e=Ses.esle(ev),nb=NOTA.olay(ev);if(nb){const q=[...L.b,...L.d].flatMap(g=>g.E).find(q=>q.nota==nb);if(q){DG.set(ev.i,q);continue}}if(!e||Ses.ozel(e))continue;')
deg(M, 'const g=[...notasi(q).g];g.dag=q;', 'const g0=notasi(q).g,g=[...g0];g.nk=g0.nk;g.dag=q;')

for f, s in D.items(): (S / f).write_text(s, encoding='utf-8')
dosyalar()
print('nota yaması tamam:', ', '.join(D), '+', ', '.join(YENI), '+ yemek/ (56 parça)')
