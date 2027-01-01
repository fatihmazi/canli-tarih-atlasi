#!/usr/bin/env python3
"""Sonra dinle / künye paneli yaması. Kullanım: python3 muzik_yama.py [site klasörü]
Önce bütün eşleşmeler denetlenir, biri bile tutmazsa hiçbir dosya yazılmaz."""
import sys, shutil, pathlib
S = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/w/site')
KAYNAK = pathlib.Path('/home/claude/w/muzik_site/begeni.js')
D = {}
def deg(dosya, eski, yeni, adet=1):
    s = D.get(dosya) or (S / dosya).read_text(encoding='utf-8')
    n = s.count(eski)
    assert n == adet, f'{dosya}: {adet} eşleşme beklenirken {n} bulundu: {eski[:90]!r}'
    D[dosya] = s.replace(eski, yeni)

assert KAYNAK.exists(), 'begeni.js yok'
assert 'begeni.js' not in (S / 'index.html').read_text(encoding='utf-8'), 'yama zaten uygulanmış'

# index.html: künye gerçek bir düğme olur, yeni betik eklenir
deg('index.html', '<div id="muz" hidden aria-label="Çalan müzik"></div>', '<button id="muz" type="button" hidden aria-haspopup="dialog" aria-expanded="false"></button>')
deg('index.html', '<script src="muzikler.js"></script>', '<script src="muzikler.js"></script><script src="begeni.js"></script>')

# atlas.js: künye değişince haber, kısa bildirim dışarıya açılır
deg('atlas.js', "window.__muzik=q;m.hidden=!q;if(!q)return;", "window.__muzik=q;m.hidden=!q;if(!q)return;window.__bgMuz&&window.__bgMuz(q,e);")
deg('atlas.js', 'window.__a={paylasB,', 'window.__a={bildir,paylasB,')

# ses.js: atlas için üretilen ezgi, filmdeki tohumu ve havasıyla yeniden çalınabilir
deg('ses.js', "tmp=.28;EZG=bestele(x.no||7,'',S[0]", "tmp=x.m=='huzun'?.42:x.m=='hucum'?.225:.28;EZG=bestele(x.no||7,x.m||'',S[0]")

M = 'muzikler.js'
# üretilen ezginin kimliği: s:biçem:tohum:hava:olay. Ayrıntısız kimlik eskisi gibi biçemin kendisidir
deg(M, "kim=q=>q.t=='s'?'s:'+q.s:", "kim=q=>q.t=='s'?'s:'+q.s+(q.tohum||''):")
deg(M, "'e:'+Ses.ezgi[q.ek??q.i][0]:kim(q);", "'e:'+Ses.ezgi[q.ek??q.i][0]:q.t=='s'?'s:'+q.s:kim(q);")
deg(M, "{s:q.s,no:q.i+5}", "{s:q.s,no:q.no||q.i+5,m:q.hava}")
deg(M, "bul=id=>har().get(id),", "bul=id=>har().get(id)||turet(id),TRT=new Map(),turet=id=>{if(TRT.has(id))return TRT.get(id);const m=/^s:(\\w+)(:(\\d+):(\\w*):(.*))$/.exec(id),q=m&&har().get('s:'+m[1]);if(!q)return;const A=window.__a,e=A&&A.ev[A.KOD.indexOf(m[5])],o={...q,b:null,tohum:m[2],no:+m[3],hava:m[4],ad:q.ad+(e?': '+e.ad:' ezgisi')};TRT.set(id,o);return o},")
# Sonra dinle: kendi listelerimin başında duran, silinmeyen özel liste
deg(M, "if(!Array.isArray(LS))LS=[];", "if(!Array.isArray(LS))LS=[];if(!LS.some(l=>l.sd))LS.unshift({ad:'Sonra dinle',e:[],sd:1});const sdL=()=>LS.find(l=>l.sd),sdVar=q=>sdL().e.includes(kim(q)),sdCevir=q=>{const l=sdL(),id=kim(q),i=l.e.indexOf(id);geriAl=null;if(i<0)l.e.push(id);else{l.e.splice(i,1);if(bst&&bst.sd&&!$('mzl').hidden)geriAl={m:'“'+q.ad+'” çıkarıldı.',f(){l.e.splice(i,0,id)}}}sakla();if(!$('mzl').hidden){yenile();calar()}return i<0},kalp=q=>{const v=sdVar(q),b=dg(v?'♥\\uFE0E':'♡',()=>sdCevir(q),'yn','h'+kim(q));b.setAttribute('aria-label','Sonra dinle: '+q.ad);b.setAttribute('aria-pressed',v);return b};")
deg(M, "return{no,ad:l.ad,yil:'',alt:ozet(E),E}", "return{no,sd:l.sd,ad:l.ad,yil:'',alt:l.sd&&!E.length?'Filmde çalan müziğin adına dokun, kalbe bas':ozet(E),E}")
deg(M, "if(SIRA&&SIRA.no!=null&&L.l[SIRA.no]){const A=L.l[SIRA.no].E;", "if(SIRA&&SIRA.no!=null&&L.l[SIRA.no]){const A=[...L.l[SIRA.no].E],ci=SIRA.A.indexOf(cal);/* çalan parça listeden çıkarılsa da sıradaki yeri korunur */if(ci>=0&&!A.includes(cal))A.splice(ci,0,cal);")
deg(M, "'Listem '+(LS.length+1)", "'Listem '+LS.length", 2)
deg(M, "if(L.l.length){o.append(el('h3','Listelerim'));L.l.forEach(q=>grupSatiri(q,'l'))}", "o.append(el('h3','Filmlerden'));L.l.filter(q=>q.sd).forEach(q=>grupSatiri(q,'l'));{const G=window.__bgGecmis?window.__bgGecmis():[];if(G.length)grupSatiri({ad:'Filmlerde son çalanlar',hz:1,gc:1,yil:'',alt:'En yenisi başta',E:G},'l')}if(L.l.some(q=>!q.sd)){o.append(el('h3','Listelerim'));L.l.filter(q=>!q.sd).forEach(q=>grupSatiri(q,'l'))}")
deg(M, "dg(duzen?'Düzenlemeyi bitir':'Düzenle',", "dg(bst.sd?duzen?'Sıralamayı bitir':'Sırala':duzen?'Düzenlemeyi bitir':'Düzenle',")
deg(M, "'','duz');e.append(d);if(duzen){", "'','duz');if(!bst.sd||bst.E.length>1||duzen)e.append(d);if(duzen&&!bst.sd){")
deg(M, "o.append(el('li','Bu liste boş. Arama", "o.append(el('li',bst.sd?'Burada henüz parça yok. Film izlerken sağ üstteki müzik adına dokun ve “Sonra dinle”ye bas, parça buraya gelsin. Klavyede L tuşu da ekler. Buradaki bir parçayı eklemek için yanındaki artıya dokun.':'Bu liste boş. Arama")
deg(M, "b.setAttribute('aria-expanded',acikE===q);return[b]}", "b.setAttribute('aria-expanded',acikE===q);return bst&&(bst.sd||bst.gc)&&!ara?[kalp(q),b]:[b]}")
deg(M, "'Haritada aç',()=>haritada(q),'','har'));const x=", "'Haritada aç',()=>haritada(q),'','har'));{const v=sdVar(q),b=dg((v?'♥\\uFE0E':'♡')+' Sonra dinle',()=>sdCevir(q),'','snd');b.setAttribute('aria-pressed',v);e.append(b)}const x=")
deg(M, "yn(LS.some(l=>l.e.includes(id))?", "yn(LS.some(l=>!(l.sd&&bst&&(bst.sd||bst.gc)&&!ara)&&l.e.includes(id))?")
# çalarken film kapanmaz, kaldığı yerde bekler; film yeniden başlarsa liste susar
deg(M, "if(!$('cik').hidden)$('cik').click();sus();", "sus();")
deg(M, "if(sur&&$('mzl').hidden&&!$('cik').hidden){", "if(sur&&$('mzl').hidden&&!$('cik').hidden&&$('oynat').getAttribute('aria-label')=='Duraklat'){")
deg(M, "function mini(){", "function mini(){window.__bgHaber&&window.__bgHaber();")
# künyedeki parçayı bulur; dokununca açılan panel begeni.js içindedir
deg(M, "$('muz').onclick=()=>{const q=window.__muzik;if(!q)return ac();kur();const t=", "const filmdeki=(q,e)=>{kur();if(!q.kayit&&!q.ad){const s=L.s.find(x=>x.i==q.no);return s&&e?bul('s:'+s.s+':'+(e.i+3)+':'+(e.s&&e.s.muzik||'')+':'+window.__a.KOD[e.i])||s:s}const t=")
deg(M, "v=p&&(bul(kim(p))||p);if(!v)return ac();listede(v);sirala(gosterilen());oynat(v,0)};", "v=p&&(bul(kim(p))||p);return v};")
deg(M, "window.__mz={ac,", "window.__mz={filmdeki,bul,cins,grup,sdVar,sdCevir,sdAc(){kur();listeKur();ac('l',L.l.find(l=>l.sd))},get sdSay(){return sdL().e.length},tekCal(q){sirala([q]);hs=0;oynat(q,0)},get an(){return{t:yerim(),s:sureOf(),m:msj}},ac,")

for d, s in D.items():
    (S / d).write_text(s, encoding='utf-8')
if KAYNAK.resolve() != (S / 'begeni.js').resolve():
    shutil.copyfile(KAYNAK, S / 'begeni.js')
print('Yama tamam:', ', '.join([*D, 'begeni.js']))
