import csv,json
D='/home/claude/nota/SymbTr/txt/'
# dosya, ad, besteci, başlangıç, bitiş, konular, düzenli ifade (olay adında), stil, süre sn
L='''segah_maye--ilahi--devrirevan--sem-i_ruhuna--sultan_veled|Şem-i Ruhuna|Sultan Veled, 13. yüzyıl|1240|1330|*|Mevlana|tasavvuf
acem--ilahi--nimevsat--calabim_bir--haci_bayram_veli|Çalabım Bir Şar Yaratmış|Hacı Bayram Veli'nin sözleri|1299|1453|TBF||tasavvuf
mahur--kar--hafif--gul_bi-ruh-i--abdulkadir_meragi|Mahur Kâr|Abdülkadir Meragi'ye atfedilir|1360|1500|TBAF||saray
rast--nakis--duyek--amed_nesim-i--abdulkadir_meragi|Rast Nakış Beste|Abdülkadir Meragi'ye atfedilir|1360|1530|TBAF||saray
irak--ilahi--yuruksemai--uyan_ey--iii_murat|Uyan Ey Gözlerim|söz III. Murad|1560|1620|TBF||tasavvuf
mahur--pesrev--duyek----gazi_giray_han|Mahur Peşrev|Gazi Giray Han|1500|1690|TBA||saray
huzzam--pesrev--fahte----gazi_giray_han|Hüzzam Peşrev|Gazi Giray Han|1530|1690|TBA||saray
acemasiran--pesrev--muhammes----gazi_giray_han|Acemaşiran Peşrev|Gazi Giray Han|1530|1700|TBA||saray
beyati--mehter--yuruksemai_ii----zurnazen_dagi_ahmet_celebi|Beyati Mehter Havası|Zurnazen Dağî Ahmed Çelebi, 17. yüzyıl|1299|1826|S||mehter
buselik--mehter--yuruksemai_ii----zurnazen_ibrahim_aga|Buselik Mehter Havası|Zurnazen İbrahim Ağa, 17. yüzyıl|1299|1826|S||mehter
saba--mehter--hafif----zurnazen_dagi_ahmet_celebi|Saba Mehter Havası|Zurnazen Dağî Ahmed Çelebi, 17. yüzyıl|1299|1826|S||mehter
huseyni--ilahi--turkdarbi--ey_dil--ali_ufki|Ey Dil|Ali Ufkî derlemesi, 17. yüzyıl|1560|1700|FB||halk
huseyni--ilahi--agirduyek--allah_allah--ali_ufki|Hüseyni İlahi|Ali Ufkî derlemesi, 17. yüzyıl|1560|1700|FT||halk
hicaz_humayun--turku--aksak--estergon_kalasi--|Estergon Kalesi|halk türküsü|1526|1700|S|Budin|Uyvar|Estergon|Macar|Haçova|Kanije|mehter
segah--tekbir--durakevferi--allah_u_ekber--itri|Bayram Tekbiri|Itri|1640|1720|B|Itri|tasavvuf
neva--kar--nimsakil--ey_gulbun-i--itri|Neva Kâr|Itri|1650|1730|TBA||saray
neva--sazsemaisi--aksaksemai----kantemiroglu|Neva Saz Semaisi|Dimitri Kantemir|1680|1750|TBA||saray
muhayyer--pesrev--ferimuhammes----kantemiroglu|Muhayyer Peşrev|Dimitri Kantemir|1680|1760|TBA||saray
pesendide--sazsemaisi--aksaksemai----iii_selim|Pesendide Saz Semaisi|III. Selim|1760|1810|TBA||saray
isfahan--sarki--devrihindi--ey_gaziler--iii_selim|Ey Gaziler|III. Selim|1770|1826|S||mehter
huseyni--pesrev--devrikebir----iii_selim|Hüseyni Peşrev|III. Selim|1750|1810|TBA||saray
rast--sarki--semai--yine_bir_gulnihal--dede_efendi|Yine Bir Gülnihal|Dede Efendi|1808|1862|TBA||saray
gulizar--kocekce--aksak--nazli_nazli--dede_efendi|Gülizar Köçekçe|Dede Efendi|1780|1860|FB||halk
ferahfeza--pesrev--devrikebir----dede_efendi|Ferahfeza Peşrevi|Dede Efendi|1808|1870|TA||saray
gerdaniye--turku--nimsofyan--cezayirin_harmanlari--bursa|Cezayir'in Harmanları|halk türküsü|1830|1835|*|Cezayir|halk
nihavent--turku--nimsofyan--uskudara_gider--|Üsküdar'a Gider İken|İstanbul türküsü, Kırım Savaşı yılları|1850|1880|*|Silistre|Sinop|vapur|Hilal|Dolmabahçe|İstanbul|klasik
hicaz--turku--sofyan--su_yaltadan--kirim|Şu Yalta'dan|Kırım türküsü|1768|1865|*|Kırım|Çerkes|halk
muhayyerkurdi--mars--semai--tuna_nehri--rumeli|Plevne Marşı (Tuna Nehri)|halk ezgisi|1877|1879|*|Plevne|93 Harbi|Ayastefanos|bando
ussak--turku--turkaksagi--drama_koprusu--|Drama Köprüsü|Rumeli türküsü|1890|1914|SF|Balkan|Edirne|Londra|rumeli
hicaz--turku--turkaksagi--mayadagdan_kalkan--|Maya Dağdan Kalkan Kazlar|Rumeli türküsü|1877|1995|*|göç|Mübadele|Bulgar|Kosova|rumeli
nikriz--longa--nimsofyan----tanburi_cemil_bey|Nikriz Longa|Tanburi Cemil Bey|1890|1918|BTF||saray
ferahfeza--sazsemaisi--aksaksemai----tanburi_cemil_bey|Ferahfeza Saz Semaisi|Tanburi Cemil Bey|1890|1922|BTA||saray
sehnaz--longa--sofyan----santuri_ethem_efendi|Şehnaz Longa|Santuri Ethem Efendi|1870|1918|BTF||saray
huseyni--sazsemaisi--aksaksemai----tatyos_efendi|Hüseyni Saz Semaisi|Tatyos Efendi|1870|1914|TBA||saray
huseyni--mars--sofyan--ceddin_deden--kaptanzade_ali_riza_bey|Ceddin Deden|Kaptanzade Ali Rıza Bey|1912|1918|S|Savaşı başlar|Kutülamare|Galiçya|Kafkas|mehter
mahur--mars--sofyan--gafil_ne--muallim_ismail_hakki_bey|Gafil Ne Bilir|Muallim İsmail Hakkı Bey|1908|1918|S|Trablus|Kanal|Yavuz|Sarıkamış|bando
rast--mars--sofyan--baska_bir--musa_sureyya_bey|Rast Marş|Musa Süreyya Bey|1908|1923|T|Meşrutiyet|31 Mart|bando
neva--turku--sofyan--canakkale_icinde--|Çanakkale İçinde|halk türküsü, 1915|1915|1916|*|Çanakkale|halk
huseyni--turku--sofyan--hey_onbesli--tokat|Hey Onbeşli|Tokat türküsü, 1915|1914|1919|*|Sarıkamış|Nablus|Mondros|Birüssebi|salgın|biter|halk
nikriz--turku--sofyan--kahve_yemenden--|Kahve Yemen'den Gelir|halk türküsü|1516|1917|*|Hicaz|Hint seferi|Arap isyanı|arap
huzzam--turku--ikizaksak--cirpinirdi_karadeniz--uzeyir_hacibeyov|Çırpınırdı Karadeniz|Üzeyir Hacıbeyli|1918|2021|*|Bakü|Karabağ|Kafkas İslam|azeri
neva--turku--nimsofyan--ankaranin_tasina--ankara|Ankara'nın Taşına Bak|Millî Mücadele türküsü|1919|1923|*|Sakarya|Kütahya|Tekâlif|Temsil|Meclis|başkent|halk
rehavi--mars--ikizaksak--hos_gelisler--|Hoş Gelişler Ola|halk ezgisi, 1919-1923|1919|1938|*|Samsun|Sivas|Erzurum|Cumhuriyet ilan|Onuncu|Amasya|cumhuriyet
hicaz--zeybek--aksak----izmir|İzmir Zeybeği|Ege zeybeği|1919|1926|S|İnönü|Büyük|İzmir|Kuvâ|zeybek
huseyni--zeybek--agiraksak--sarizeybek--osman_pehlivan|Sarı Zeybek|Ege zeybeği|1919|1940|*|Kuvâ|Atatürk’ün ölümü|Balıkesir|Büyük Taarruz|zeybek
rast--zeybek--agiraksak--kordon_zeybegi--|Kordon Zeybeği|Ege zeybeği|1922|1931|*|İzmir|Serbest|zeybek
acemasiran--mars--nimsofyan--korkma_sonmez--ali_rifat_cagatay|İstiklal Marşı'nın ilk bestesi|Ali Rıfat Çağatay, 1924-1930|1921|1930|*|İstiklal|1924|Nutuk|Halifeliğin|Tevhid|cumhuriyet
huseyni--turku--curcuna--sari_gelin--erzurum|Sarı Gelin|Erzurum türküsü|1828|1925|*|Aziziye|Gümrü|Doğu|Moskova|kafkas
huseyni--turku--curcuna--dersim_dort--tunceli|Dersim Dört Dağ İçinde|Tunceli türküsü|1937|1939|*|Dersim|halk
huseyni--turku--aksak--yuksek_yuksek--|Yüksek Yüksek Tepelere|halk türküsü|1923|2024|F||halk
gerdaniye--turku--kapali_curcuna--kirklar_daginin--diyarbakir|Kırklar Dağının Düzü|Diyarbakır türküsü|1950|1999|F|Köyden|PKK|GAP|Şeyh|halk
hicaz--turku--evfer--horozumun_tuyleri--istanbul|Horozumun Tüyleri|İstanbul türküsü|1700|1900|F|||halk
ussak--oyunhavasi--ikizaksak--ata_bari--artvin|Atabarı|Artvin oyun havası|1936|1970|BF|Köy Enst|Hatay|Devrim|Anıt|halk
ussak--turku--yuruksemai_ii--cilveloy--artvin|Cilveloy|Artvin türküsü|1931|1999|B||halk
muhayyer--turku--curcuna--kerpic_kerpic--diyarbakir|Kerpiç Kerpiç Üstüne|Diyarbakır türküsü|1900|1999|F|Erzincan|Almanya|halk'''
N=[]
for l in L.split('\n'):
    p=l.split('|');f,ad,b,y0,y1,k=p[:6];stil=p[-1];re='|'.join(x for x in p[6:-1] if x)
    R=[r for r in csv.DictReader(open(D+f+'.txt',encoding='utf-8-sig'),delimiter='\t')]
    n=[];t=0
    for r in R:
        ms=int(r['Ms'] or 0);k53=int(r['Koma53'] or 0)
        if ms<=0 or r['Kod']=='51':continue
        if k53<=0:n.append([None,ms])if n else None
        elif n and n[-1][0]==k53 and ms<70:n[-1][1]+=ms
        else:n.append([k53,ms])
        t+=ms
        of=float(r['Offset'] or 0)
        if t>26000 and abs(of-round(of))<.01 or t>40000:break
    o=sorted(x[0] for x in n if x[0]);md=o[len(o)//2]
    N.append([ad,b,int(y0),int(y1),k,re,stil,[v for x in n for v in((x[0]-305 if x[0] else 99),round(x[1]/10))]])
    print(ad,len(n),t//1000,'s',o[0]-305,md-305,o[-1]-305)
json.dump(N,open('ezgi_tr.json','w'),ensure_ascii=False,separators=(',',':'))
US={'aksak':'D.TkD.T.T','agiraksak':'D.TkD.T.T','sofyan':'D...T.T.','nimsofyan':'D.T.','duyek':'DT.TD.T.','agirduyek':'DT.TD.T.','curcuna':'D.TD..D.T.','kapali_curcuna':'D.TD..D.T.','turkaksagi':'D.T..','devrihindi':'D..T.T.','yuruksemai':'D.TTD.','yuruksemai_ii':'DTTDT.','semai':'D.T.T.','raksaksagi':'D.T.D.T..','ikizaksak':'D.T.T.D.T.T.','evfer':'D.T.DT.T.'}
for q,l in zip(N,L.split('\n')):
    f=l.split('|')[0];u=f.split('--')[2];t=0;M=0
    for r in csv.DictReader(open(D+f+'.txt',encoding='utf-8-sig'),delimiter='\t'):
        ms=int(r['Ms'] or 0)
        if r['Kod']!='51':t+=ms
        o=float(r['Offset'] or 0)
        if o>=1 and abs(o-round(o))<.002:M=t/round(o);break
    p=US.get(u,'')
    q+= [p if M else '',round(M/10)]
SM=dict(C=-9,D=-7,E=-5,F=-4,G=-2,A=0,B=2)
def nt(s,bpm):
    o=[];x=s.replace('|',' ').split();b=60000/bpm
    for a,d in zip(x[::2],x[1::2]):
        k=99 if a=='r' else round((SM[a[0]]+(1 if '#' in a else 0)+(int(a[-1])-4)*12)*53/12)
        o+=[k,round(float(d)*b/10)]
    return o
W='''Seikilos Ezgisi|Aydın'da bulunan mezar taşı, 2. yüzyıl|-900|500|TAFBSD||yunan|D.TD.T|6|200|A4 1 E5 2 E5 3 C#5 1 D5 1 E5 1 D5 3 C#5 1 D5 2 E5 1 D5 1 C#5 1 B4 1 A4 1 B4 1 G4 3 A4 1 C#5 2 E5 1 D5 1 C#5 1 D5 1 C#5 2 A4 1 B4 1 G4 1 A4 1 C#5 1 B4 1 D5 1 E5 1 C#5 1 A4 1 A4 1 A4 1 F#4 1 E4 2
Dies Irae|Orta Çağ kilise ezgisi, 13. yüzyıl|1090|1400|DSF|Haçlı|Magna|Veba|hacli||4|86|F4 1 E4 1 F4 1 D4 1 E4 1 C4 1 D4 1 D4 2 F4 1 F4 1 G4 1 F4 1 E4 1 D4 1 C4 1 E4 1 F4 1 E4 1 D4 1 D4 2
Greensleeves|İngiliz ezgisi, 16. yüzyıl|1480|1660|D||ortacag|D.TD.T|6|210|A4 1 C5 2 D5 1 E5 1.5 F5 .5 E5 1 D5 2 B4 1 G4 1.5 A4 .5 B4 1 C5 2 A4 1 A4 1.5 G#4 .5 A4 1 B4 2 G#4 1 E4 2 A4 1 C5 2 D5 1 E5 1.5 F5 .5 E5 1 D5 2 B4 1 G4 1.5 A4 .5 B4 1 C5 1.5 B4 .5 A4 1 G#4 1.5 F#4 .5 G#4 1 A4 5
Dört Mevsim, Bahar|Vivaldi, 1725|1683|1775|D||barok||4|108|C5 1 E5 1 E5 1 E5 1 D5 .5 C5 .5 G5 3 G5 .5 F5 .5 E5 1 E5 1 E5 1 D5 .5 C5 .5 G5 3 G5 .5 F5 .5 E5 1 F5 .5 G5 .5 F5 1 E5 1 D5 3
Sol Majör Menuet|Petzold, 1725 dolayı|1683|1775|DA||barok||3|120|D5 1 G4 .5 A4 .5 B4 .5 C5 .5 D5 1 G4 1 G4 1 E5 1 C5 .5 D5 .5 E5 .5 F#5 .5 G5 1 G4 1 G4 1 C5 1 D5 .5 C5 .5 B4 .5 A4 .5 B4 1 C5 .5 B4 .5 A4 .5 G4 .5 F#4 1 G4 .5 A4 .5 B4 .5 G4 .5 A4 3 D5 1 G4 .5 A4 .5 B4 .5 C5 .5 D5 1 G4 1 G4 1 E5 1 C5 .5 D5 .5 E5 .5 F#5 .5 G5 1 G4 1 G4 1 C5 1 D5 .5 C5 .5 B4 .5 A4 .5 B4 1 C5 .5 B4 .5 A4 .5 G4 .5 A4 1 B4 .5 A4 .5 G4 .5 F#4 .5 G4 3
Türk Marşı|Mozart, 1783. Mehterden esinlenmiştir|1773|1808|AD||klasik||2|126|B4 .25 A4 .25 G#4 .25 A4 .25 C5 1 D5 .25 C5 .25 B4 .25 C5 .25 E5 1 F5 .25 E5 .25 D#5 .25 E5 .25 B5 .25 A5 .25 G#5 .25 A5 .25 B5 .25 A5 .25 G#5 .25 A5 .25 C6 1 A5 .5 C6 .5 B5 .5 A5 .5 G5 .5 A5 .5 B5 .5 A5 .5 G5 .5 A5 .5 B5 .5 A5 .5 G5 .5 F#5 .5 E5 1
Küçük Bir Gece Müziği|Mozart, 1787|1760|1830|D||klasik||4|126|G4 1 r .5 D4 .5 G4 1 r .5 D4 .5 G4 .5 D4 .5 G4 .5 B4 .5 D5 1 r 1 C5 1 r .5 A4 .5 C5 1 r .5 A4 .5 C5 .5 A4 .5 F#4 .5 A4 .5 D4 1 r 1
La Marseillaise|Rouget de Lisle, 1792|1789|1799|*|Fransız İhtilali|Napolyon|Akka|bando|b.ssb.ss|4|112|G4 .25 G4 .75 G4 .25 C5 1 C5 1 D5 1 D5 1 G5 1.5 E5 .5 C5 .75 C5 .25 E5 .75 C5 .25 A4 1 F5 2 D5 .75 B4 .25 C5 2 r .75
Yankee Doodle|Amerikan ezgisi, 18. yüzyıl|1776|1783|*|Amerika|trampet|s.ssb.ss|4|132|G4 .5 G4 .5 A4 .5 B4 .5 G4 .5 B4 .5 A4 1 G4 .5 G4 .5 A4 .5 B4 .5 G4 1 F#4 1 G4 .5 G4 .5 A4 .5 B4 .5 C5 .5 B4 .5 A4 .5 G4 .5 F#4 .5 D4 .5 E4 .5 F#4 .5 G4 1 G4 1 E4 .75 F#4 .25 E4 .5 D4 .5 E4 .5 F#4 .5 G4 1 D4 .75 E4 .25 D4 .5 C4 .5 B3 1 D4 1 E4 .75 F#4 .25 E4 .5 D4 .5 E4 .5 F#4 .5 G4 .5 E4 .5 D4 .5 G4 .5 F#4 .5 A4 .5 G4 1 G4 1
Neşeye Övgü, 9. Senfoni|Beethoven, 1824|1824|2010|*|Viyana Kong|1848|birliği|Avrupa Birliği|AB ile|AET|Gümrük|Berlin Duvarı yık|Telgraf|klasik||4|116|E4 1 E4 1 F4 1 G4 1 G4 1 F4 1 E4 1 D4 1 C4 1 C4 1 D4 1 E4 1 E4 1.5 D4 .5 D4 2 E4 1 E4 1 F4 1 G4 1 G4 1 F4 1 E4 1 D4 1 C4 1 C4 1 D4 1 E4 1 D4 1.5 C4 .5 C4 2
5. Senfoni|Beethoven, 1808. Savaşta zafer işareti olarak yayınlandı|1808|1945|*|II. Dünya Savaşı başlar|Fransa düşer|Stalingrad|Normandiya|Alamein|Yalta|Waterloo|senfoni||2|108|r .5 G4 .5 G4 .5 G4 .5 D#4 2 r .5 F4 .5 F4 .5 F4 .5 D4 3 r .5 G4 .5 G4 .5 G4 .5 D#4 .5 G#4 .5 G#4 .5 G#4 .5 G4 .5 D#5 .5 D#5 .5 D#5 .5 C5 2 r .5 G4 .5 G4 .5 G4 .5 D4 .5 G#4 .5 G#4 .5 G#4 .5 G4 .5 F5 .5 F5 .5 F5 .5 D5 2
Cenaze Marşı|Chopin, 1839|1839|2001|*|Auschwitz|Hiroşima|Versay|11 Eylül|I. Dünya Savaşı biter|Hocalı|senfoni||4|56|A#4 1 A#4 .75 A#4 .25 A#4 1 C#5 .75 C5 .25 C5 .75 A#4 .25 A#4 .75 A4 .25 A#4 2
Kuğu Gölü|Çaykovski, 1876|1876|1991|*|Sovyet|Rusya|Brest|Barbarossa|Reval|iki blok|rus||4|84|E5 2 A4 .5 B4 .5 C5 .5 D5 .5 E5 1.5 C5 .5 E5 1.5 C5 .5 E5 1.5 A4 .5 C5 .5 A4 .5 F4 .5 C5 .5 A4 3 r 1
Oh! Susanna|Stephen Foster, 1848|1848|1929|*|ABD|Wilson|amerika|b.s.b.s.|2|108|C4 .25 D4 .25 E4 .5 G4 .5 G4 .75 A4 .25 G4 .5 E4 .5 C4 .75 D4 .25 E4 .5 E4 .5 D4 .5 C4 .5 D4 1.5 C4 .25 D4 .25 E4 .5 G4 .5 G4 .75 A4 .25 G4 .5 E4 .5 C4 .75 D4 .25 E4 .5 E4 .5 D4 .5 D4 .5 C4 1.5
When the Saints Go Marching In|Amerikan halk ezgisi, caz klasiği|1918|1960|*|Buhran|Truman|Pearl|Marshall|caz|b.s.b.sz|4|150|r 1 C4 1 E4 1 F4 1 G4 4 r 1 C4 1 E4 1 F4 1 G4 4 r 1 C4 1 E4 1 F4 1 G4 2 E4 2 C4 2 E4 2 D4 4 r 1 E4 1 E4 1 D4 1 C4 3 C4 1 E4 2 G4 1 G4 1 F4 3 E4 .5 F4 .5 G4 2 E4 2 C4 2 D4 2 C4 4
Sakura|Japon ezgisi|1800|2024|*|Meiji|Ertuğrul|Rus-Japon|Hiroşima|japon|t.......|4|84|A4 1 A4 1 B4 2 A4 1 A4 1 B4 2 A4 1 B4 1 C5 1 B4 1 A4 1 B4 .5 A4 .5 F4 2 E4 1 C4 1 E4 1 F4 1 E4 1 E4 .5 C4 .5 B3 2 A4 1 B4 1 C5 1 B4 1 A4 1 B4 .5 A4 .5 F4 2 E4 1 C4 1 E4 1 F4 1 E4 1 E4 .5 C4 .5 B3 2 A4 1 A4 1 B4 2 A4 1 A4 1 B4 2 E4 1 F4 1 B4 .5 A4 .5 F4 1 E4 3 r 1
Mo Li Hua (Yasemin Çiçeği)|Çin ezgisi, 18. yüzyıl|1750|2024|*|Çin Halk|Covid|cin|D...h...|4|92|E5 1 E5 .5 G5 .5 A5 .5 C6 .5 C6 .5 A5 .5 G5 1 G5 .5 A5 .5 G5 2 E5 1 E5 .5 G5 .5 A5 .5 C6 .5 C6 .5 A5 .5 G5 1 G5 .5 A5 .5 G5 2 G5 1 G5 1 G5 1 E5 .5 G5 .5 A5 1 A5 1 G5 2 E5 1 D5 .5 E5 .5 G5 1 E5 .5 D5 .5 C5 1 C5 .5 D5 .5 C5 2'''
STL='yunan hacli ortacag barok klasik bando trampet senfoni rus amerika caz japon cin'.split()
for l in W.split('\n'):
    p=l.split('|');i=next(j for j in range(5,len(p)) if p[j] in STL);re='|'.join(x for x in p[5:i] if x)
    pat,mb,bpm,nn=p[i+1:i+5]
    N.append([p[0],p[1],int(p[2]),int(p[3]),p[4],re,p[i],nt(nn,float(bpm)),pat,round(float(mb)*6000/float(bpm))])
for q in N:
    if q[0].startswith(('Mahur Kâr','Rast Nakış')) or q[1]=='Gazi Giray Han' and q[3]<1700:q[6]='erken'
    q[5]=q[5].replace("'","’")
json.dump(N,open('site/ezgi.json','w'),ensure_ascii=False,separators=(',',':'));print(len(N),'ezgi')
