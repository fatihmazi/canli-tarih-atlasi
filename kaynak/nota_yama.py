#!/usr/bin/env python3
"""Notadan canlandırılanlar yaması. Kullanım: python3 nota_yama.py [site klasörü]
Yeni dosyalar: nota.js (çalgılar, künyeler), nota.json (23 parçanın çok sesli notası).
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

for f in ('nota.js', 'nota.json'): assert (KOD / f).exists(), f + ' yok'
assert len(json.loads((KOD / 'nota.json').read_text())) == 23
assert 'nota.js' not in (S / 'index.html').read_text(encoding='utf-8'), 'yama zaten uygulanmış'

# index.html
sonra('index.html', '<script src="besteci.js"></script>', '<script src="nota.js"></script>')
once('index.html', '#mzc>small:empty{display:none}', '#mzc #mzy{opacity:.88;margin:2px 0;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}@media(max-height:620px){#mzc #mzy{display:none}}\n')

# ses.js: çok sesli parçalar kendi orkestrasıyla çalar
once('ses.js', 'function dongu(){if(!A||!mod)return;', "/* notadan canlandırılan çok sesli parçalar: nota.js */\nlet nko=null,nkt=0;const nkKapat=s=>{if(nko){nko.kapat(s);nko=null}};\n")
sonra('ses.js', 'function dongu(){if(!A||!mod)return;', "if(gun&&gun.nk){if(!nko){nkt=lst?lst.t0:A.currentTime+.2;nko=NOTA.cal(A,muz,gun.nk,nkt,lst?Math.max(0,A.currentTime+.15-lst.t0):0)}if(!lst&&A.currentTime-nkt>gun.nk.s+1.5){nkKapat(.1);return}nko.adim(A.currentTime+1.2);return}")
deg('ses.js', 'function listeDur(){if(!lst)return;lst=null;', 'function listeDur(){if(!lst)return;lst=null;nkKapat(.1);')
deg('ses.js', 'if(x.g){gun=[...x.g];', 'if(x.g&&x.g.nk){gun=[...x.g];gun.nk=x.g.nk;sti=gun[6];lst={sure:gun.nk.s}}else if(x.g){gun=[...x.g];')
sonra('ses.js', "if(an===muzik.an)return;if(m){listeDur();lstH&&lstH('film')}", 'nkKapat(.3);')
deg('ses.js', 'function gerilim(k){if(kay)k*=.35;', 'function gerilim(k){if(kay||gun&&gun.nk)k*=.35;')
once('ses.js', "return{tur:g?'Eski ezgi, bilgisayar çalıyor'", "if(g&&g.nk)return{tur:'Notasından canlandırıldı',no:-1,ad:g[0],kim:g[1],dag:g.dag,calgi:NOTA.calgilar(g.nk)};")

# muzikler.js: listeler, künye, harita yeri, sahnelere dağıtım
M = 'muzikler.js'
once(M, "f=='valse_davet'?'https://dergipark", "NOTA.bilgi[f]?NOTA.bilgi[f].u:")
deg(M, "q.nota?q.nota=='valse_davet'?", "q.nota?NOTA.bilgi[q.nota]?'Nota: '+NOTA.bilgi[q.nota].kt:q.nota=='valse_davet'?")
once(M, "const m=el('p');m.id='mzd';", "if(q.nota&&NOTA.bilgi[q.nota]){const o=el('small',NOTA.bilgi[q.nota].o);o.id='mzy';c.append(o)}\n ")
once(M, "if(msj&&cal===q)p.append(el('p',msj,'nt'));mini()}", "if(q.nota&&NOTA.bilgi[q.nota])p.insertBefore(el('p',NOTA.bilgi[q.nota].o),d);")
once(M, "{g:[q.ad,q.g,0,0,'','',/^(Gazi|Itri|Doğu)/", "BN[q.nota]&&BN[q.nota].b?NOTA.g(q,BN[q.nota]):")
once(M, 'const yer=q=>{', "const notaAl=()=>Promise.all([fetch('besteci_nota.json').then(r=>r.json()),fetch('nota.json').then(r=>r.ok?r.json():{}).catch(()=>({}))]).then(([a,b])=>Object.assign(a,b));\n")
sonra(M, 'const yer=q=>{', 'if(q.nota&&NOTA.bilgi[q.nota])return NOTA.bilgi[q.nota].yer;')
deg(M, "fetch('besteci_nota.json').then(r=>r.json()).then(o=>{BN=o})", 'notaAl().then(o=>{BN=o})', 2)
deg(M, 'if(!L.h)L.h=HZ.map(', 'if(!L.h)L.h=[...NOTA.liste,...HZ].map(')
deg(M, "const OSM=['Besteci padişahlar ve şehzadeler',", "const OSM=['Besteci padişahlar ve şehzadeler','Kadın besteciler, Osmanlı','Eski Osmanlı ustaları',")
deg(M, '!/^(Padişah|Besteci kr)/.test(g.ad)', '!/^(Padişah|Besteci kr|Sarayın)/.test(g.ad)')
deg(M, 'const e=Ses.esle(ev);if(!e||Ses.ozel(e))continue;', 'const e=Ses.esle(ev),nb=NOTA.olay(ev);if(nb){const q=[...L.b,...L.d].flatMap(g=>g.E).find(q=>q.nota==nb);if(q){DG.set(ev.i,q);continue}}if(!e||Ses.ozel(e))continue;')
deg(M, 'const g=[...notasi(q).g];g.dag=q;', 'const g0=notasi(q).g,g=[...g0];g.nk=g0.nk;g.dag=q;')

for f, s in D.items(): (S / f).write_text(s, encoding='utf-8')
for f in ('nota.js', 'nota.json'): shutil.copy(KOD / f, S / f)
print('nota yaması tamam:', ', '.join(D), '+ nota.js, nota.json')
