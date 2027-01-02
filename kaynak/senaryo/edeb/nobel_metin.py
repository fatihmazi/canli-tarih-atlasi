import json
def yaz(dosya,ad,kar,P,soz):
    json.dump({'ad':ad,'karakter':kar,'perdeler':[{'mekan':m,'bolum':[dict(zip('bmkz',x)) for x in B]} for m,B in P],'soz':soz},open(f'/home/claude/w/senaryo/edeb/n/{dosya}.json','w'),ensure_ascii=False,indent=1)
N='Nobel Vakfı, özyaşam öyküsü'
yaz('pamuk','Orhan Pamuk’un hayatı','Uzun boylu, ince, gözlüklü; gençliğinde koyu dağınık saçlı, sonra kırlaşmış',[
('Nişantaşı, Pamuk Apartmanı',[
 ('Büyük bir ailenin içine doğar','Orhan Pamuk 7 Haziran 1952’de İstanbul’da doğar. Dedesi demiryolu yapımından ve fabrikalardan servet kazanmıştır. Babası da mühendistir ama girdiği işlerde hep para kaybeder.',N,'1952, Nişantaşı'),
 ('Her katta bir akraba','Nişantaşı’ndaki apartmanın katlarında babaanne, amcalar, halalar oturur. Kapılar hep açıktır. Çocuk Orhan bu kalabalığın sofralarını ve kavgalarını izler; ileride hepsi romanlarına girecektir.',N+'; İstanbul','1950’ler, Nişantaşı'),
 ('Yedi yaşında ressam','Yedi yaşından yirmi iki yaşına dek tek hayali ressam olmaktır. Evin bir köşesinde saatlerce resim yapar. Kâğıda en çok İstanbul sokaklarını, camileri ve Boğaz’ı geçirir.',N,'1959-1974, İstanbul')]),
('Boğaz kıyısı, kış akşamı',[
 ('Geçen gemileri sayan çocuk','Evde canı sıkılınca Boğaz’a bakar, geçen gemileri sayar. Kimi yük gemisidir, kimi dev bir tanker. Kentin sisli, kışlı hâlini bütün güzel günlerinden daha çok sever.','İstanbul: Hatıralar ve Şehir','1960’lar, Boğaziçi'),
 ('Hüzün bir kentin rengi olur','Yıkılan ahşap yalılar, karlı sokaklar, soluk lambalar… Yıllar sonra İstanbul adlı kitabında bu duyguya “hüzün” der. Ona göre hüzün tek kişinin değil, bütün kentin paylaştığı bir duygudur.','İstanbul: Hatıralar ve Şehir, 2003','İstanbul')]),
('Bir öğrencinin odası',[
 ('Üç yıl mimarlık','Aile ondan mühendis ya da mimar olmasını bekler. İstanbul Teknik Üniversitesi’nde üç yıl mimarlık okur. Çizdiği planlar iyidir ama aklı başka yerdedir. Okulu bırakır, gazetecilik bölümüne geçer.',N,'1970’ler, İstanbul'),
 ('Fırçayı bırakır, kalemi alır','Yirmi iki yaşında, kendisinin de açıklayamadığı bir nedenle resim yapmayı keser ve ilk romanına başlar. Evdekiler kaygılanır: Bu ülkede yazarlıkla geçinen kaç kişi vardır?',N,'1974, İstanbul'),
 ('Kapısı kapalı oda','Yıllarca bir odaya kapanır. Okur, yazar, siler, yeniden yazar. Yazarlığın sırrını esinde değil, sabırda bulur: Ona göre yazmak, iğneyle kuyu kazmaya benzer.','Nobel konuşması, 2006','1974-1978, İstanbul')]),
('Babıâli’de bir yayınevi',[
 ('Ödül var, yayımcı yok','1979’da ilk romanı Milliyet’in yarışmasında birinciliği paylaşır. Yine de kitap basılmaz. Genç yazar elinde kalın dosyasıyla kapı kapı dolaşır, yayımcı araması dört yıl sürer.',N+'; kaynakça','1979-1982, İstanbul'),
 ('Cevdet Bey ve Oğulları','Roman sonunda 1982’de çıkar. Nişantaşı’nda yaşayan tüccar bir ailenin üç kuşağını, onlarla birlikte değişen Türkiye’yi anlatır. Ertesi yıl Orhan Kemal Roman Ödülü’nü alır.','Nobel Vakfı, kaynakça','1982, İstanbul'),
 ('Beyaz Kale’nin iki yüzü','1983’te Sessiz Ev, 1985’te Beyaz Kale gelir. Beyaz Kale’de Venedikli bir tutsakla Osmanlı bir hoca birbirine ikiz gibi benzer. Hangisi kimdir? Pamuk’un en sevdiği soru budur.','Nobel Vakfı, kaynakça','1983-1985')]),
('New York, kitaplıkta bir masa',[
 ('Uzaktan bakınca İstanbul','1985’te New York’a gider, Columbia Üniversitesi’nde üç yıl konuk araştırmacı olur. Kitaplıkta eski Doğu hikâyelerini okur. Kentinden uzaktayken onu daha iyi görmeye başlar.',N,'1985-1988, New York'),
 ('Kara Kitap','Burada Kara Kitap’a başlar. Avukat Galip, kaybolan karısı Rüya’yı karlı İstanbul sokaklarında arar. Kitap 1990’da çıkınca çok tartışılır. Pamuk kendi sesini bu romanda bulduğunu söyler.',N,'1985-1990')]),
('Saray nakkaşhanesi, bir romanın içi',[
 ('Bir minyatürün içine girmek','Ressam olmak isteyen çocuk, 1998’de ressamların romanını yazar. Benim Adım Kırmızı 1591 yılının karlı İstanbul’unda geçer. Padişahın gizli bir kitabı için çalışan nakkaşlardan biri ortadan kaybolur.','Benim Adım Kırmızı, 1998','1591, romanın İstanbul’u'),
 ('Köpek de konuşur, renk de','Her bölümü başka biri anlatır: nakkaş, âşık, köpek, ağaç, para, hatta kırmızı rengin kendisi. Kitap resimde iki bakışı tartışır: Doğu’nun nakşı ile Batı’nın gördüğünü çizen portresi.','Benim Adım Kırmızı, 1998','1591, romanın İstanbul’u')]),
('Kars, kar altında',[
 ('Yolları kapatan kar','2002’de çıkan Kar romanında şair Ka, otobüsle Kars’a gelir. Kar üç gün durmaz, yollar kapanır, kent dünyadan kopar. Pamuk romanı yazmak için Kars’a gidip sokak sokak notlar tutmuştur.','Kar, 2002; yazarın söyleşileri','1990’lar, Kars'),
 ('Zor sorularla dolu bir kent','Kapanan kentte bir tiyatro gecesi darbeye döner. Roman inanç, yoksulluk ve siyaset üstüne herkese söz verir, kimseyi haklı çıkarmaz. Pek çok dile çevrilir, yazarın dünyadaki ününü büyütür.','Nobel Vakfı, kaynakça','Kars')]),
('New York, 2006 sonbaharı',[
 ('Mahkemeye çıkan yazar','2005’te bir İsviçre dergisine söylediği sözler yüzünden Türklüğü aşağılamakla suçlanır. Kimi sözlerine öfkelenir, kimi düşünce özgürlüğünü savunur. Dava Ocak 2006’da düşer.','Nobel Vakfı; bianet, 2006','2005-2006, İstanbul'),
 ('Sabah çalan telefon','2006’da New York’ta ders vermeye başlar. Bir ay sonra, 12 Ekim’de telefon çalar: Nobel Edebiyat Ödülü onundur. Gerekçede, kentinin hüzünlü ruhunu ararken yeni simgeler bulduğu yazar.','Nobel Vakfı, 2006','12 Ekim 2006, New York')]),
('Stockholm, İsveç Akademisi',[
 ('Babamın bavulu','7 Aralık 2006’da kürsüye çıkar ve Türkçe konuşur. Babası ölmeden önce ona kendi yazılarıyla dolu küçük, siyah bir bavul bırakmıştır. Pamuk bavulu açmaktan korktuğunu anlatır: Ya babası iyi bir yazarsa?','Nobel konuşması, 2006','7 Aralık 2006, Stockholm'),
 ('Nobel alan ilk Türk','Üç gün sonra madalyasını İsveç Kralı’nın elinden alır. Elli dört yaşındadır. Nobel kazanan ilk Türk odur. Kitapları altmıştan fazla dile çevrilir, dünyanın dört yanında okunur.','Nobel Vakfı, 2006','10 Aralık 2006, Stockholm')]),
('Çukurcuma, Masumiyet Müzesi',[
 ('Bir romandan müze çıkar','2008’de Masumiyet Müzesi’ni yayımlar. Kemal, sevdiği Füsun’un dokunduğu her eşyayı saklar. Pamuk, daha romanı yazarken eski saatler, fincanlar, oyuncaklar toplamıştır.','Masumiyet Müzesi; müze','2008, İstanbul'),
 ('Seksen üç bölüm, seksen üç kutu','2012’de Çukurcuma’da eski bir evde müzeyi gerçekten açar. Romanın her bölümü için bir vitrin vardır. Uydurma bir aşkın gerçek eşyaları sergilenir. Müze 2014’te Avrupa’da yılın müzesi seçilir.','Masumiyet Müzesi; EMF 2014','2012-2014, Çukurcuma'),
 ('Bozacı Mevlut ve veba adası','Kafamda Bir Tuhaflık’ta sokaklarda boza satan Mevlut’u, Veba Geceleri’nde 1901’de salgınla boğuşan bir Osmanlı adasını anlatır. Ressamlık da geri döner: Defterlerine yine resim yapmaya başlar.','Kafamda Bir Tuhaflık, 2014; Veba Geceleri, 2021','2014-2021'),
 ('Masada geçen bir hayat','Hayatını düşününce gözünün önüne bir masada durmadan çalışan biri geldiğini söyler. Bugün de yazmayı sürdürür. Nişantaşı’nda pencereden bakan çocuk, kentini bütün dünyaya okutmuştur.',N,'Bugün, İstanbul')])],
[['Benim Adım Kırmızı: saray nakkaşlarının sanat, aşk ve sır dolu romanı','1998'],['Kar: kar altında dünyadan kopan Kars’ta üç gün','2002'],['İstanbul: kendi çocukluğu ile kentinin hüznünü birlikte anlatan kitap','2003']])
yaz('sancar','Aziz Sancar’ın hayatı','Kırlaşmış geriye taranmış saçlı, gözlüksüz, sakalsız; laboratuvar önlüklü',[
('Mardin, Savur',[
 ('Sekiz çocuğun yedincisi','Aziz Sancar 8 Eylül 1946’da Mardin’in Savur ilçesinde doğar. Babası Abdülgani çiftçidir. Annesi Meryem okuma yazma bilmez ama bir kararı vardır: Çocuklarının hepsi okuyacaktır.',N,'1946, Savur'),
 ('Beş yaşında okuma yazma','En büyük ağabeyi Kenan onu karşısına oturtur, daha okula gitmeden okuma yazma öğretir. Aziz beş yaşındadır. Kenan ileride general olacak, kardeşi ise hücrelerin dilini okuyacaktır.',N,'1951, Savur'),
 ('Keçiler ve badem çiçekleri','Okuldan sonra bahçede ailesine yardım eder. Meyve ağaçlarına bakar, hiç sevmese de keçileri otlatır. Baharda açan badem çiçeklerini ise Amerika’da bile unutmaz.',N,'1950’ler, Savur')]),
('Mardin, futbol sahası',[
 ('Kaleci Aziz','Mardin Lisesi’nin birincisidir, aynı zamanda kalecisidir. Savurspor’da da oynar. Genç millî takım seçmelerine çağrılınca boyunun kaleciliğe yetmeyeceğini düşünür, futbolu bırakıp derslerine döner.',N,'1960’lar, Mardin'),
 ('Kimya mı, tıp mı?','Kimya öğretmeni ona bu bilimi sevdirir, Aziz kimyacı olmak ister. 1963’te hem kimyayı hem tıbbı kazanır. Arkadaşlarıyla birlikte tıbbı seçer. Kimyadan ise hiç kopmayacaktır.',N,'1963, Mardin')]),
('İstanbul Tıp Fakültesi',[
 ('Kendini kanıtlamak ister','Büyük kentin ünlü liselerinden gelenlerle aynı sıradadır. Güneydoğulu bir öğrencinin de onlar kadar iyi olduğunu göstermek için durmadan çalışır. Gezmeye, eğlenceye pek vakit ayırmaz.',N,'1963-1969, İstanbul'),
 ('Çift sarmalla tanışma','İkinci sınıfta DNA’nın çift sarmalını öğrenir. Canlının bütün bilgisi, burulmuş bir merdivene benzeyen bu molekülde yazılıdır. O gün kararını verir: Biyokimyacı olacaktır.',N,'1965, İstanbul'),
 ('Okulun birincisi','Haziran 1969’da fakülteyi birincilikle bitirir. Hemen yurt dışına gidebilir ama önce borcunu ödemek ister. Çantasını alır, memleketine hekim olarak döner.',N,'1969, İstanbul')]),
('Sürgücü, bir köy meydanı',[
 ('Cipli köy doktoru','Önce Savur’daki evlerinde parasız hasta bakar. Sonra Sürgücü’ye hekim atanır. Emrindeki ciple köy köy dolaşır. Maaşıyla ilaç, çocuklara da oyuncak alır.',N,'1969-1971, Sürgücü'),
 ('Hayatının en mutlu ayları','Köylüler onu öyle sever ki kimi kadınlar reçetesini başlığına muska gibi iliştirir. Sancar yıllar sonra bu on sekiz aya hayatının en mutlu dönemi der. Ama aklında hep DNA vardır.',N+'; TÜBİTAK Bilim ve Teknik','1970, Sürgücü')]),
('Dallas, Teksas Üniversitesi',[
 ('İngilizce bilmeyen öğrenci','1971’de bursla Amerika’ya, Johns Hopkins’e gider. Fransızca bilir, İngilizcesi yetmez. Yalnız kalır, bir yıl sonra Savur’a döner. Yenilgiyi kabul etmez; dilini geliştirip yeniden yola çıkar.',N,'1971-1973, Baltimore ve Savur'),
 ('Mavi ışıkla dirilen bakteriler','Morötesi ışık bakteriyi öldürür, mavi ışık ise diriltir. Bunu yapan enzimi bulan Claud Rupert’in Dallas’taki laboratuvarına girer. 1975’te o enzimin genini çoğaltmayı başarır.',N,'1974-1975, Dallas'),
 ('Bu iş sana göre değil','Bir çalışma arkadaşı ona laboratuvar için yeteneği olmadığını söyler. Söz ağırdır, Sancar sarsılır ama bırakmaz. Aynı laboratuvarda Gwen Boles’la tanışır; 1978’de evlenirler.',N,'1975-1978, Dallas')]),
('Yale Üniversitesi, gece laboratuvarı',[
 ('Gece süren deneyler','1977’de doktorasını bitirir ama iş bulması kolay değildir. Yale’de Dean Rupp’ın laboratuvarında yardımcı olarak çalışmaya başlar. Işığı en geç sönen pencere çoğu gece onunkidir.',N,'1977, New Haven'),
 ('Bozuk parça nasıl çıkar?','Güneş ışığı DNA’da leke gibi hasarlar bırakır. Sancar 1982’de bakterinin bunu nasıl onardığını gösterir: Enzim hasarın iki yanından keser, bozuk parçayı söküp atar.',N,'1982, New Haven'),
 ('Elli ret mektubu','Üniversitelere başvurur, elliye yakın ret alır. Sonunda Kuzey Karolina Üniversitesi hem ona hem Gwen’e kapı açar. İkisi Chapel Hill’e taşınır, birkaç gün içinde deneylere başlarlar.',N,'1981-1983, Chapel Hill')]),
('Hücrenin içi',[
 ('Hücrenin tamir ustaları','Aynı işi insan hücresinde arar. Burada onarım çok daha karmaşıktır: Pek çok protein sırayla gelir, sarmalı açar, iki yandan keser. Boşluk yeni harflerle doldurulup dikilir.','Nobel Vakfı, kimya ödülü 2015','İnsan hücresi'),
 ('Yalnız Tanrı ve ben','8 Kasım 1991’de insan hücresinden kesilip çıkan o küçücük DNA parçasını yakalar. Gwen’e, insan hakkındaki bu bilgiyi o an yalnız Tanrı’nın ve kendisinin bildiğini söyler.',N,'1991, Chapel Hill'),
 ('İçimizdeki saat','Kriptokrom adlı proteinin vücudun gece gündüz saatini kurduğunu gösterenlerden biri olur. Onarımın günün saatine göre değiştiğini bulur. Bu bilgi kanser ilaçlarını daha iyi kullanmak için araştırılır.',N,'1996-bugün')]),
('Chapel Hill, sabahın beşi',[
 ('Sabahın beşinde bir telefon','7 Ekim 2015’te telefonu Gwen açar, eşini uyandırır. Saat beştir. Arayan İsveç’tir: Nobel Kimya Ödülü. Uyku sersemi Sancar, bunun inanılmaz bir onur olduğunu söyleyip teşekkür eder.','Anadolu Ajansı, 2016','7 Ekim 2015, Chapel Hill')]),
('Stockholm, ödül salonu',[
 ('Üç tamir ustası, bir ödül','Ödülü Tomas Lindahl ve Paul Modrich’le paylaşır. Üçü de hücrenin DNA’sını başka bir yoldan onardığını göstermiştir. Sancar, bilim dalında Nobel alan ilk Türk olur.','Nobel Vakfı, 2015','10 Aralık 2015, Stockholm')]),
('Ankara, Anıtkabir',[
 ('Madalya Atatürk’ün yanında','19 Mayıs 2016’da madalyasını ve belgesini Anıtkabir’e verir. Başarısını Cumhuriyet’in okullarına borçlu olduğunu söyler. Savur’dan çıkan çocuk, ödülünü milletine emanet eder.','Cumhuriyet; Daily Sabah','19 Mayıs 2016, Ankara'),
 ('Uzaktaki Türk evi','Gwen’le bir vakıf kurarlar. Chapel Hill’de açtıkları Türk Evi, Amerika’ya gelen Türk öğrencilere kapısını açar. Gençlere öğüdü hep aynıdır: çok çalışın, yılmayın.','Aziz ve Gwen Sancar Vakfı','2007’den bugüne'),
 ('Savur’daki ışık','Doğduğu ev bugün müzedir. Bir zamanlar beş yaşında harfleri söktüğü odaya şimdi okul çocukları girer. Sancar ise laboratuvarında kansere karşı çalışmayı sürdürür.','CNN Türk, 2026','Bugün, Savur ve Chapel Hill')])],
[['Nükleotit kesip çıkarma: hücrenin Güneş’in bozduğu DNA’yı onarma yolu','1982-1991'],['Fotoliyaz: mavi ışıkla DNA onaran enzimin geni','1975'],['Kriptokrom: vücudun gece gündüz saatini kuran protein','1996-1999']])
yaz('acemoglu','Daron Acemoğlu’nun hayatı','Orta boylu, kısa kır saçlı, kısa kır sakallı, gözlüksüz; ceketli',[
('Kadıköy, bir aile evi',[
 ('Hukukçu baba, şair anne','Daron Acemoğlu 3 Eylül 1967’de İstanbul’da, Ermeni bir ailenin tek çocuğu olarak doğar. Babası Kevork üniversitede ticaret hukuku okutur. Annesi İrma şiir yazan bir öğretmendir.','Nobel Vakfı; Arkas News','1967, İstanbul'),
 ('Annesinin okulunda','Kadıköy’deki Aramyan Uncuyan İlkokulu’na gider. Okulun müdürü annesidir. Evde kitap, dergi ve tartışma eksik olmaz. Çocuk, büyüklerin ülke üstüne konuşmalarını dinleyerek büyür.','Arkas News; Agos','1970’ler, Kadıköy')]),
('Galatasaray Lisesi',[
 ('Okulda askerler','12 Eylül 1980’de darbe olduğunda ortaokul öğrencisidir. Her yerde, okulunda bile askerler görür. Yıllar sonra, siyasetle ekonomi arasındaki bağı merak etmesinin o günlerde başladığını anlatır.','NPR; MIT News','1980, İstanbul'),
 ('Neden bazı ülkeler yoksul?','Gazetelerde pahalılık, kuyruklar ve işsizlik vardır. Genç Daron’un aklına bir soru takılır: Bir ülkenin zengin ya da yoksul olmasına ne karar verir? 1986’da Galatasaray Lisesi’ni bitirir.','Söyleşileri; Nobel Vakfı','1980’ler, İstanbul')]),
('York, İngiltere',[
 ('Yağmurlu bir kampüs','İktisat okumak için İngiltere’ye, York Üniversitesi’ne gider. Sorusuna sayılarla cevap aramayı öğrenir. Uzun yağmurlu günler kitaplıkta, denklemlerin arasında geçer.','York Üniversitesi; Nobel Vakfı','1986-1989, York'),
 ('Babasının haberi','1988’de babasını yitirir, daha öğrencidir. Üç yıl sonra annesini de kaybedecektir. Zor yıllardır ama okulu bırakmaz. 1989’da üniversiteyi bitirir ve Londra’ya geçer.','Bloomberg HT; Agos','1988-1991, York ve Londra')]),
('Londra Ekonomi Okulu',[
 ('Yirmi beşinde doktor','Londra Ekonomi Okulu’nda yedi bölümlük bir tez yazar. Jürideki hocaya göre en zayıf üç bölüm bile doktora için yeter de artar. 1992’de, yirmi beş yaşında doktordur.','LSE; Shimer, 2007','1990-1992, Londra'),
 ('Otuz, kırk, elli kat','Tezini bitirirken ülkelerin gelirlerini gösteren sayılara bakar ve şaşırır. Kimi ülkede insanlar ötekilerden elli kat zengindir. Ona göre bu farkta doğal olan hiçbir şey yoktur.','Nobel Vakfı, söyleşi','1992, Londra')]),
('Boston, MIT’de bir derslik',[
 ('MIT’nin genç hocası','1993’te Amerika’ya, Massachusetts Teknoloji Enstitüsü’ne geçer. Öğrencilerinin kimi ondan yaşlıdır. Tahtayı baştan başa denklemle doldurur, sonra hepsini günlük bir örnekle açıklar.','MIT','1993, Boston'),
 ('Üç arkadaş, tek soru','Simon Johnson ve James Robinson’la birlikte çalışmaya başlar. Üçü de aynı soruyu sorar: Zenginlik iklimden mi, kültürden mi, yoksa insanların koyduğu kurallardan mı doğar?','Nobel Vakfı, 2024','1990’ların sonu, Boston'),
 ('Genç iktisatçıların madalyası','2005’te kırk yaşın altındaki en başarılı iktisatçılara verilen John Bates Clark Madalyası’nı alır. Eşi Asu Özdağlar da MIT’de bilgisayar ve elektrik mühendisliği profesörüdür.','Amerikan İktisat Derneği; MIT','2005, Boston')]),
('Okyanus kıyısında bir sömürge',[
 ('Beş yüz yıllık ipucu','Cevabı tarihte ararlar. Avrupalılar dünyaya yayılırken her yere aynı düzeni götürmez. Hastalığın az olduğu yere yerleşip kendileri için hak ve yasa kurarlar, öteki yerlerden yalnız servet taşırlar.','Acemoğlu, Johnson, Robinson, 2001','1500-1900'),
 ('Zengin olan yoksullaşır','1500’de Aztek ve İnka ülkeleri kalabalık ve zengindir, bugün oralar daha yoksuldur. İklim değişmemiştir. Değişen, halkın emeğini birkaç kişiye aktaran kurallardır ve izleri yüzyıllarca silinmez.','Acemoğlu, Johnson, Robinson, 2002','1500 ve bugün')]),
('Nogales, bir çitin iki yanı',[
 ('Tek kent, iki ülke','Nogales kentinin ortasından bir çit geçer. Kuzeyi ABD’de, güneyi Meksika’dadır. Hava aynıdır, yemekler aynıdır, aileler akrabadır. Yine de kuzeyde gelir ve eğitim daha yüksektir.','Ulusların Düşüşü, 2012','Nogales, ABD ve Meksika'),
 ('Kapsayan ve sömüren kurumlar','Farkı kurallarla açıklarlar. Mülkiyeti koruyan, herkese okul ve iş yolu açan düzene “kapsayıcı” derler. Gücü ve kazancı birkaç kişide toplayan düzene ise “sömürücü”.','Ulusların Düşüşü, 2012','Nogales'),
 ('Herkes aynı fikirde değil','Ulusların Düşüşü 2012’de çıkar, dünyada çok okunur. Coğrafyanın, kültürün ya da iyi yöneticilerin payını az bulanlar, kullanılan verileri eleştirenler de olur. Tartışma bilimi ilerletir.','Ulusların Düşüşü, 2012; eleştiriler','2012 ve sonrası')]),
('Dokuma tezgâhından robota',[
 ('Makine kime çalışır?','Simon Johnson’la yazdığı İktidar ve Teknoloji’de bin yıllık buluşlara bakar. Buharlı tezgâh üretimi artırır ama ilk işçiler uzun süre daha iyi yaşamaz. Kazancı paylaştıran makine değil, toplumdur.','İktidar ve Teknoloji, 2023','Sanayi Devrimi'),
 ('Yapay zekâya aynı soru','Bugün aynı soruyu yapay zekâ için sorar. Makine insanın yerine mi geçsin, işini mi kolaylaştırsın? Acemoğlu’na göre buna teknoloji kendiliğinden değil, insanlar karar verir.','İktidar ve Teknoloji, 2023','Bugün')]),
('Atina, bir otel balkonu',[
 ('Balkonda gelen haber','14 Ekim 2024’te bir konuşma için Atina’dadır. Otelin balkonunda otururken telefon numarasını soran bir ileti alır, ardından İsveç arar. Boston’da eşi uyumaktadır, ona hemen haber veremez.','Nobel Vakfı, söyleşi','14 Ekim 2024, Atina')]),
('Stockholm, ödül salonu',[
 ('Nobel’i üç arkadaş paylaşır','10 Aralık 2024’te Johnson ve Robinson’la birlikte sahnededir. Ödül, kurumların nasıl oluştuğunu ve refahı nasıl etkilediğini gösteren çalışmalara verilmiştir. Türkiye’den Nobel alan üçüncü kişidir.','Nobel Vakfı, 2024','10 Aralık 2024, Stockholm'),
 ('Ekonomi ödülü nedir?','Alfred Nobel’in vasiyetinde ekonomi yoktur. Bu ödülü 1968’de İsveç Merkez Bankası onun anısına kurar. Fizik ve kimya ödülleriyle aynı törende, yine İsveç Kralı’nın eliyle verilir.','Nobel Vakfı','Stockholm'),
 ('Okul sırasındaki soru','Okul bahçesinde askerleri gören çocuğun sorusu bugün dünyanın dört yanında derslerde okutulur. Acemoğlu’nun cevabı umutludur: Kuralları insanlar koyar, öyleyse insanlar değiştirebilir.','Ulusların Düşüşü; söyleşileri','Bugün')])],
[['Ulusların Düşüşü: ülkelerin neden zengin ya da yoksul olduğunu kurumlarla açıklayan kitap','2012'],['Dar Koridor: özgürlüğün, devlet ile toplum arasındaki dengede yaşadığını anlatır','2019'],['İktidar ve Teknoloji: buluşların kime yaradığını bin yıllık tarihle sorgular','2023']])
