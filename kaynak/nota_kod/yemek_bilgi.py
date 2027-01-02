# yemek müziği künyeleri -> nota_yemek.js
# DİKKAT: site/nota_yemek.js sonradan elle değişti (GB, gbo). Bu betiği çalıştırıp doğrudan siteye kopyalama, yeni girdileri birleştir.
import json,os
A='Anonim halk ezgisi';MU='Mutopia, '
Y='''uskudar|Üsküdar’a Gider İken (Kâtibim)|A|19. yüzyıl|Kırım Savaşı yıllarında İstanbul’a yayılan, Balkanlar’dan Arap ülkelerine kadar herkesin kendinin saydığı ezgi.
fikrimden|Fikrimden Geceler Yatabilmirem|A|geleneksel|Azerbaycan’dan Anadolu’ya uzanan ağır bir sevda türküsü.
sari_gelin|Sarı Gelin|Erzurum türküsü|geleneksel|Erzurum’dan. Kafkasya’nın birçok halkı da kendi diliyle söyler.
gesi|Gesi Bağlarında|Kayseri türküsü|geleneksel|Kayseri’nin Gesi bağlarında, ailesinden uzağa gelin giden kızın özlemi.
drama|Drama Köprüsü|Rumeli türküsü|1900 dolayı|Drama’lı Hasan’ın öyküsünü anlatan Rumeli türküsü.
mayadag|Maya Dağdan Kalkan Kazlar|Rumeli türküsü|geleneksel|Rumeli’den göç edenlerin yanında getirdiği türkülerden.
indim_havuz|İndim Havuz Başına|İstanbul türküsü|geleneksel|İstanbul’un bahçe ve mesire türkülerinden.
feslegen|Fesleğen Ektim Gül Bitti|Tanburi Mustafa Çavuş|18. yüzyıl|Üç yüz yıllık bir İstanbul şarkısı, türkü gibi dilden dile geçti.
yemenim|Yemenimde Hare Var|A|geleneksel|Mahur makamında, neşeli bir şehir türküsü.
niksar|Niksar’ın Fidanları|Tokat türküsü|geleneksel|Tokat’ın Niksar ilçesinden.
elif|Elif Dedim Be Dedim|Kütahya türküsü|geleneksel|Kütahya’dan ağır, duru bir türkü.
carsamba|Çarşamba’yı Sel Aldı|Samsun türküsü|geleneksel|Yeşilırmak’ın taştığı Çarşamba ovasından.
cokertme|Çökertme’den Çıktım da|Bodrum türküsü|geleneksel|Bodrum’un Halil’i ile Çakır Gülsüm’ün öyküsü.
harmandali|Harmandalı Zeybeği|Ege zeybeği|geleneksel|Ağır ağır dönen, tek başına oynanan efe oyunu.
kordon|Kordon Zeybeği|Ege zeybeği|geleneksel|İzmir Kordon’unun zeybeği.
cemil_zeybek|Nikriz Zeybek|Tanburi Cemil Bey|1900 dolayı|Cemil Bey Ege zeybeklerini dinleyip kendi zeybeklerini yazdı.
cemil_sirto|Nikriz Sirto|Tanburi Cemil Bey|1900 dolayı|Ege’nin iki yakasında oynanan hızlı dans.
cemil_longa|Nikriz Longa|Tanburi Cemil Bey|1900 dolayı|Fasılların sonunda çalınan, yıldırım gibi bir parça. Burada biraz yumuşatıldı.
sehnaz_longa|Şehnaz Longa|Santuri Ethem Efendi|1900 dolayı|Her fasılın vazgeçilmez kapanışı.
sebuh_longa|Kürdilihicazkâr Longa|Kemani Sebuh|19. yüzyıl sonu|İstanbullu Ermeni kemancının en ünlü longası.
cecen|Çeçen Kızı|Tanburi Cemil Bey|1900 dolayı|Cemil Bey’in kemençesiyle ünlenen oyun havası.
gulnihal|Yine Bir Gülnihal|Dede Efendi|19. yüzyıl başı|Dede Efendi’nin vals ölçüsündeki şarkısı. Saray, valsi yeni tanıyordu.
vucud|Vücud İkliminin Sultanısın Sen|Hacı Arif Bey|19. yüzyıl|Şarkı biçiminin büyük ustasından.
gamzede|Gamzedeyim Devâ Bulmam|Tatyos Efendi|1900 dolayı|Yoksulluk içinde ölen Tatyos Efendi’nin en bilinen şarkısı.
mani|Mani Oluyor Halimi Takrire Hicabım|Tatyos Efendi|1900 dolayı|Utancından derdini söyleyemeyen âşığın şarkısı.
ferahfeza|Ferahfeza Saz Semaisi|Tanburi Cemil Bey|1900 dolayı|Adı “iç açan” demek olan makamda bir saz semaisi.
acemkurdi|Acemkürdi Saz Semaisi|Muallim İsmail Hakkı Bey|1900 dolayı|Saray fasıl heyetinin hocasından.
bin_gul|Bin Gül Bitirir|Lemi Atlı|1900 dolayı|Boğaz’ın, yaz gecelerinin bestecisi Lemi Atlı’dan, vals havasında.'''.split('\n')
D='''satie_gym1|Gymnopédie No. 1, gitar ve keman|Erik Satie|1888|Satie bu parçaları bir kabarede piyano çalarken yazdı.|Evin Robertson
satie_gym3|Gymnopédie No. 3, flüt ve piyano|Erik Satie|1888|Ağır, yalın, acelesiz.|Evin Robertson
satie_gno1|Gnossienne No. 1, çello ve piyano|Erik Satie|1890 dolayı|Ölçü çizgisi olmadan yazılmıştı, çalan nefesine göre çalar.|Knute Snortum
satie_gno2|Gnossienne No. 2, klarnet ve gitar|Erik Satie|1890 dolayı|Satie notanın üstüne “şaşkınlıkla” gibi notlar düşerdi.|Frédéric Duperray
romance|İspanyol Romansı|Anonim|19. yüzyıl|Gitarın en bilinen ezgisi, bestecisi bilinmiyor.|jeff covey
recuerdos|Elhamra Hatıraları|Francisco Tárrega|1896|Gırnata’daki Elhamra Sarayı’nın çeşmelerinden esinlendi.|Stewart Holmes
capricho|Arap Kaprisi|Francisco Tárrega|1892|İspanya’nın Endülüs geçmişine gitarla bir selam.|Glen Larsen
adelita|Adelita|Francisco Tárrega|1900 dolayı|Kısacık bir mazurka, önce gitar, sonra flütle.|Stewart Holmes
elise|Elise’ye, piyano ve gitar|Ludwig van Beethoven|1810|Elise’nin kim olduğu hâlâ tartışılır.|Stelios Samelis
ayisigi1|Ay Işığı Sonatı, 1. bölüm|Ludwig van Beethoven|1801|Adı Beethoven’dan değil, onu göl üstündeki ay ışığına benzeten bir şairden gelir.|Stewart Holmes
patetik2|Patetik Sonat, 2. bölüm, çelloyla|Ludwig van Beethoven|1799|Beethoven’ın en şarkı gibi ezgilerinden.|Chris Sawer
chopin_vals|Si Minör Vals|Frédéric Chopin|1829|Chopin on dokuz yaşındayken yazdı, ölümünden sonra basıldı.|Roland Goretzki
chopin_mi|Mi Minör Prelüd, çelloyla|Frédéric Chopin|1838|Chopin’in cenazesinde de çalındı.|Magnus Lewis-Smith
brahms_vals|La Bemol Vals, kemanla|Johannes Brahms|1865|Viyana’ya yerleşen Brahms’ın valse selamı.|Brian D. Rude
field_noc|Beşinci Nocturne|John Field|1817|Nocturne’ü bulan İrlandalı, Chopin’e yol açtı.|Alex Schreiber
faure_pavane|Pavane, flüt ve gitar|Gabriel Fauré|1887|Eski bir saray dansının gölgesi.|Gabriel Hondet
faure_dolly|Dolly’nin Ninnisi|Gabriel Fauré|1893|Dost bir ailenin küçük kızı Dolly için yazıldı.|Mike Blackstock
bach_siciliano|Siciliano, flüt ve gitar|Johann Sebastian Bach’a bağlanır|1730’lar|Sicilya çoban danslarının salınan ölçüsü.|Mike Blackstock
goldberg|Goldberg Çeşitlemeleri, Arya|Johann Sebastian Bach|1741|Uykusuz bir kont için yazıldığı anlatılır.|JD Erickson
gounod_ave|Ave Maria, keman ve piyano|Bach ve Charles Gounod|1853|Gounod, Bach’ın prelüdünün üstüne yeni bir ezgi yazdı.|Mutopia dizgisi
mendel_gondol|Venedik Gondol Şarkısı|Felix Mendelssohn|1830|Mendelssohn bunu Venedik’te yazdı.|Ryan Prince
mendel_sarki|Sözsüz Şarkı No. 1|Felix Mendelssohn|1830’lar|Adı üstünde, sözsüz şarkı.|Nora Widdecke
napoliten|Napoliten Dans|Pyotr İlyiç Çaykovski|1876|Kuğu Gölü’nden, Napoli sokaklarının havası.|Laurence Sardain
eski_fransiz|Eski Bir Fransız Şarkısı|Pyotr İlyiç Çaykovski|1878|Çocuk Albümü’nden, eski bir Fransız ezgisi üzerine.|David McNamara
bethena|Bethena, konser valsi|Scott Joplin|1905|Ragtime’ın kralından, genç yaşta yitirdiği eşinin ardından yazılan vals.|Magnus Lewis-Smith
eugenia|Eugenia|Scott Joplin|1906|Ağır ve zarif bir ragtime.|Jefferson dos Santos Felix
greensleeves|Greensleeves|Anonim İngiliz ezgisi|16. yüzyıl|Dört yüz yıldır çalınır. Gitar, flüt ve keman sırayla.|Ralf Axel Gehlert
sor_si|Si Minör Etüt|Fernando Sor|1828|Gitarcıların “ay ışığı” dediği küçük parça.|Glen Larsen
tuna|Tuna Dalgaları|Iosif Ivanovici|1880|Romen bando şefinin bestesi. Hüzünlü vals deyince akla gelen ilk ezgilerden.|@SPUDS ezgi arşivi@https://spuds.thursdaycontra.com/TuneLinks.html
mancurya|Mançurya Tepelerinde|İlya Şatrov|1906|Bando şefi Şatrov, 1905 Mukden Savaşı’nda ölen arkadaşlarının ardından yazdı.|@John Chambers ezgi arşivi@http://trillian.mit.edu/~jc/music/abc/
dalgalar|Dalgaların Üzerinde|Juventino Rosas|1888|Otomi yerlisi Meksikalı genç kemancının dünyayı dolaşan valsi. Sirklerde, lunaparklarda çok çalındı.|@Traditional Tune Archive, CC BY-SA@https://tunearch.org/wiki/Over_the_Waves_(1)
patenciler|Patenciler|Émile Waldteufel|1882|Paris’te Boulogne Ormanı’nın buz pistinde kayanlara bakarak yazıldı.|@Traditional Tune Archive, CC BY-SA@https://tunearch.org/wiki/Skater%27s_Waltz
greensleeves_uzun|Greensleeves, uzun çalım|Anonim İngiliz ezgisi|16. yüzyıl|Sekiz turda sekiz ayrı hava: yalnız gitar, flüt, viyolonsel ve arp, koşan gitar, yaylılar, eski balo valsi, hep birlikte, sonra yine gitar.|@atlas için yeni düzenleme@https://github.com/MutopiaProject/MutopiaProject'''.split('\n')
B={};dur=lambda k:json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'yemek',k+'.json')))['s']
IL={'uskudar':[41.02,29.01,'Üsküdar'],'sari_gelin':[39.9,41.27,'Erzurum'],'gesi':[38.77,35.6,'Gesi, Kayseri'],'drama':[41.15,24.15,'Drama'],'mayadag':[41.6,21.5,'Rumeli'],'niksar':[40.59,36.95,'Niksar, Tokat'],'elif':[39.42,29.98,'Kütahya'],'carsamba':[41.2,36.72,'Çarşamba, Samsun'],'cokertme':[37.03,27.43,'Bodrum'],'harmandali':[38.42,27.14,'İzmir'],'kordon':[38.42,27.14,'İzmir'],'fikrimden':[40.4,49.87,'Bakü']}
PL={'tuna':[44.43,26.1,'Bükreş'],'mancurya':[41.8,123.43,'Mukden'],'dalgalar':[19.43,-99.13,'Meksiko'],'patenciler':[48.86,2.25,'Paris'],'satie':[48.86,2.35,'Paris'],'romance':[40.42,-3.7,'Madrid'],'recuerdos':[37.18,-3.6,'Gırnata'],'capricho':[39.47,-.38,'Valensiya'],'adelita':[39.47,-.38,'Valensiya'],'elise':[48.21,16.37,'Viyana'],'ayisigi1':[48.21,16.37,'Viyana'],'patetik2':[48.21,16.37,'Viyana'],'chopin_vals':[52.23,21.01,'Varşova'],'chopin_mi':[39.71,2.62,'Mayorka'],'brahms_vals':[48.21,16.37,'Viyana'],'field':[59.94,30.31,'Petersburg'],'faure':[48.86,2.35,'Paris'],'bach':[51.34,12.37,'Leipzig'],'goldberg':[51.34,12.37,'Leipzig'],'gounod':[48.86,2.35,'Paris'],'mendel_gondol':[45.44,12.33,'Venedik'],'mendel_sarki':[52.52,13.4,'Berlin'],'napoliten':[55.75,37.62,'Moskova'],'eski':[55.75,37.62,'Moskova'],'bethena':[38.63,-90.2,'St. Louis'],'eugenia':[38.63,-90.2,'St. Louis'],'greens':[51.51,-.13,'Londra'],'sor':[48.86,2.35,'Paris']}
for l in Y:
    k,ad,kim,yil,o=l.split('|');kim=A if kim=='A' else kim
    B[k]=dict(ad=ad+('' if 'nonim' in kim or 'türk' in kim or 'zeybe' in kim else ', '+kim),k=kim,y=yil,s=round(dur(k)),o=o,kt='SymbTr derlemesi',u='https://github.com/MTG/SymbTr',yer=IL.get(k,[41.01,28.97,'İstanbul']),st='saray',yem=1)
for l in D:
    k,ad,kim,yil,o,m=l.split('|');yr=next(v for q,v in PL.items() if k.startswith(q))
    B[k]=dict(ad=ad+('' if 'nonim' in kim else ', '+kim),k=kim,y=yil,s=round(dur(k)),o=o,kt='Mutopia, '+m if m[0]!='@' else m.split('@')[1],u='https://github.com/MutopiaProject/MutopiaProject' if m[0]!='@' else m.split('@')[2],yer=yr,st='klasik',yem=1)
YL=[l.split('|')[0] for l in Y];DL=[l.split('|')[0] for l in D]
R=[['Erik Satie','Gymnopédie No. 2'],['Erik Satie','Gnossienne No. 4'],['Claude Debussy','Ay Işığı (Clair de Lune)'],['Claude Debussy','Birinci Arabesk'],['Claude Debussy','Keten Saçlı Kız'],['Claude Debussy','Düş (Rêverie)'],['Frédéric Chopin','Nocturne, Op. 9 No. 2'],['Frédéric Chopin','Do Diyez Minör Nocturne'],['Frédéric Chopin','La Minör Vals'],['Frédéric Chopin','Yağmur Damlası Prelüdü'],['Franz Liszt','Teselli No. 3'],['Franz Liszt','Aşk Düşü No. 3'],['Franz Schubert','Serenat'],['Franz Schubert','Sol Bemol Impromptu'],['Johann Sebastian Bach','Sol Teli Üzerine Arya'],['Antonio Vivaldi','Dört Mevsim, Kış, 2. bölüm'],['Antonio Vivaldi','Dört Mevsim, İlkbahar, 2. bölüm'],['Antonio Vivaldi','Mandolin Konçertosu, Do majör'],['Wolfgang Amadeus Mozart','Klarnet Konçertosu, 2. bölüm'],['Johann Strauss','Mavi Tuna'],['Johann Strauss','İmparator Valsi'],['Johannes Brahms','La Majör Intermezzo'],['Pyotr İlyiç Çaykovski','Uyuyan Güzel Valsi'],['Edvard Grieg','Holberg Süiti, Arya'],['Sergey Rahmaninov','Vocalise'],['Scott Joplin','The Entertainer'],['Scott Joplin','Solace']]
# hangi çalgı gerçek kayıt, hangisi bilgisayar sesi
import re
NJ=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'nota.js')).read();AN=dict(re.findall(r"(\w+):'([^']+)'",re.search(r"const AD=\{(.*?)\};",NJ)[1]));AV=dict(re.findall(r"(\w+):'([^']+)'",re.search(r"const VA=\{(.*?)\};",NJ)[1]));OA=set(re.findall(r"'(\w+)'",re.search(r"ad:\[('keman'.*?)\]",NJ)[1]))|{'yaylid'}
from arac import VR
def cins(p):
    G=[];S=[]
    for b in p['b']:
        if b['c']=='dem':continue
        if b['c']!='vur':L=[(AN[b['c']]+(' (grup)' if b['c']=='viyolonsel' and b['c'] in OA else ''),b['c'] in OA)]
        else:
            o=b['o'];L=[(AV[VR[o[i]][:3]],bool(re.match('par|cer|dar|ork|ucg|bas|tra',VR[o[i]]))) for i in range(2,len(o),4)]
        for a,g in L:
            H=G if g else S
            if a not in H:H.append(a)
    return ('Gerçek çalgı kaydı: '+', '.join(G)+'. ' if G else '')+(('Bilgisayar sesi: '+', '.join(S)+'.') if G and S else 'Çalgıların hepsi bilgisayar sesi.' if S else '')
KK=os.path.dirname(os.path.abspath(__file__));CG={k:cins(p) for k,p in json.load(open(KK+'/nota.json')).items()};CG.update({k:cins(json.load(open(f'{KK}/yemek/{k}.json'))) for k in B})
js="""/* Yemek müziği: lokantada çalınacak türden sözsüz seçkiler. Notalar yemek/<ad>.json içinde, çalınacağı zaman yüklenir */
(()=>{const N=window.NOTA,CG=%s,B=%s,Y=%s,D=%s,R=%s;Object.assign(N.bilgi,B);/* künyede hangi çalgının gerçek kayıt olduğu yazar */for(const k in CG)if(N.bilgi[k])N.bilgi[k].o+=' '+CG[k];{const s=document.createElement('style');s.textContent='#mzc #mzy{-webkit-line-clamp:6}';document.head&&document.head.append(s)}const e=k=>{const b=B[k];return[b.ad,b.y,'',k,b.s]},a='Yemek müziği: yerli',b='Yemek müziği: yabancı';
if(window.DUNYA)DUNYA.push([a,'18. – 20. yüzyıl','Bilinen türküler, şarkılar, longalar. Dönemin ve yörenin çalgılarıyla, sözsüz','^$',Y.map(e)],[b,'16. – 20. yüzyıl','Gitar, piyano ve yaylılarla bilinen ezgiler, sözsüz','^$',D.map(e)]);
/* iki kaynaktan gelen parçalar dönüşümlü dizilir */
const K=[];for(let i=0;i<Math.max(D.length,R.length);i++){D[i]&&K.push([b,B[D[i]].ad]);R[i]&&K.push(R[i])}K.splice(4,0,['Sarayın Batı müziği',N.bilgi.davet_saray.ad]);
const S='Besteci padişahlar ve şehzadeler';N.liste.push([a,'Bağlama, kaval, kemençe, ud, kanun ve neyle, sözsüz. Karışık da çalınır',[...Y.map(k=>[a,B[k].ad]),[S,N.bilgi.seyfeddin_beyati.ad],['Eski Osmanlı ustaları',N.bilgi.sebuh_sirto.ad]]],[b,'Sofrada çalacak, sözsüz valsler, gitar ve piyano parçaları',K]);
N.liste.push(['Valsler','Hüzünlü valsler önde, balo salonu valsleri arkada',[...['tuna','mancurya','chopin_vals'].map(k=>[b,B[k].ad]),['Frédéric Chopin','La Minör Vals'],[b,B.greensleeves_uzun.ad],['Johannes Brahms','3. Senfoni, 3. bölüm'],[b,B.bethena.ad],[a,B.gulnihal.ad],[b,B.dalgalar.ad],[b,B.patenciler.ad],[b,B.brahms_vals.ad],['Pyotr İlyiç Çaykovski','Fındıkkıran, Çiçeklerin Valsi'],['Pyotr İlyiç Çaykovski','Uyuyan Güzel Valsi'],['Johann Strauss','Mavi Tuna'],['Johann Strauss','İmparator Valsi'],['Johann Strauss','Viyana Ormanlarından Masallar'],['Sarayın Batı müziği',N.bilgi.davet_saray.ad],['Frédéric Chopin','Dakika Valsi'],[b,B.greensleeves.ad]]])})();
"""%(json.dumps(CG,ensure_ascii=False,separators=(',',':')),json.dumps(B,ensure_ascii=False,separators=(',',':')),json.dumps(YL),json.dumps(DL),json.dumps(R,ensure_ascii=False))
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'nota_yemek.js'),'w').write(js);print(len(YL),len(DL),len(R),'—' in js)
