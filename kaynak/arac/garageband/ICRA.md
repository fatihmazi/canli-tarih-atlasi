# İCRA REHBERİ: MIDI'den GarageBand'e insan gibi çalma

2 Ocak 2027. Web araştırması 20 çağrıyla sınırlı tutuldu.

## 0. Neyin kaynağı var?

- `[K1]`-`[K7]`: okunan kaynaktan (liste sonda). `[Ö]`: ekibin kendi GarageBand ölçümü.
- **İşaretsiz her sayı "genel müzik bilgisi"dir**: icra geleneğine dayanan başlangıç değeri, ölçülmüş veri değil. Bölüm 4'teki sayıların neredeyse tamamı böyledir; son karar kulağın.
- Ölçü numaraları (ö.) bellekten yazıldı, `~` olanlar daha belirsiz. **Koda koymadan önce notayla karşılaştır.**

## 1. GarageBand neye tepki veriyor?

| Denetleyici | Sonuç [Ö] | Nasıl kullanılır |
|---|---|---|
| Velocity | 20→120 arası ~20-28 dB, sürekli | 1 dB ≈ 4 velocity (ölçümden hesap) |
| CC11 | Çalışıyor; 10→127 ≈ 20-25 dB | Üflemeli/yaylı/koroda crescendo ve nota içi kemer |
| CC7 | Çalışıyor | Yalnız genel denge; parça başında bir kez |
| CC64 | Çalışıyor | Piyano, arp. Yarım pedal denenmedi: yalnız 0/127 gönder |
| CC1 | **Hiçbir sesi değiştirmiyor** | Kullanma; titreşim CC1 ile yapılamaz |
| Legato geçişi | **Yok**; bindirme iki sesi üst üste bindirir | Bindirme kısa (1.6) |
| Solo keman/viyola/çello | **Yok**; hepsi String Ensemble | Solo ezgiyi üflemeliye ya da piyanoya ver (bölüm 3) |
| Pizzicato | **Yay sesi veriyor** | Kullanma; klasik gitar ya da arp |
| Pitch bend | doğrulanmadı | Kullanma |

CC11 ölçümü kabaca doğrusal genliğe uyuyor: `dB ≈ 20*log10(cc/127)` (hesap: 10 → -22 dB). Buna göre 113 = -1, 90 = -3, 64 = -6, 45 = -9, 32 = -12 dB. Apple kılavuzu CC numarası vermiyor; yalnız Piyano Rulosu'nun MIDI denetleyici değişimlerini gösterdiğini yazıyor [K5].

## 2. Genel kurallar

### 2.1 KTH kuralları (her biri K ile çarpılır; K=1 değerleri [K1])

| Kural | Değer | Öneri K |
|---|---|---|
| Kısa nota daha kısa ve hafif | 200 ms'lik: -16,5 ms, -0,8 dB; 400 ms'lik: -10,5 ms, -0,5 dB; 30 ve 600 ms: 0 | 0,6 (dinleyici ortalaması da 0,6 [K2]) |
| Tiz nota gür | oktav başına +3 dB | 0,3-0,5, yalnız ezgi |
| Uzun+kısa (2:1) çifti | kısaya kendi süresinin +%12'si, uzundan aynı ms eksilir | 0,7 |
| Cümle sonu | son nota +40 ms, sonra 80 ms nefes | 1-1,5 |
| Alt cümle sonu | 80 ms nefes | 0,5 |
| Aynı perde tekrarı | ilk nota 35 ms erken bırakılır | 1, zorunlu |
| Çıkıcı dizi | nota başına -2 ms | 1 |
| Gerilimli ezgi notası | yük x 0,2 dB (en çok 1,3 dB) | 1,4 (dinleyici ortalaması [K2]) |
| Gerilimli akor | yük x 1,5 dB; pratikte +4…+10 velocity | 1 |

### 2.2 Eğriler (kodlanabilir)

    def kemer(x, bas=.04, son=.08, tepe=.60):   # cümle içi yer 0..1 -> nota süresi çarpanı
        return 1+bas*((tepe-x)/tepe)**2 if x<tepe else 1+son*((x-tepe)/(1-tepe))**2
    def ses(x, A=10, tepe=.65):                 # velocity eki: uçlarda -A, tepede 0
        u=(tepe-x)/tepe if x<tepe else (x-tepe)/(1-tepe)
        return -A*u*u
    def ritard(x, vson=.5, q=3):                # tempo çarpanı; x=1 son notanın girişi
        return (1+(vson**q-1)*x)**(1/q)
    # süre çarpanı = kemer(8 ölçü) * kemer(2-4 ölçü, yarı şiddet) / ritard

- Karesel tempo kemeri ve sesin tempoya bağlanması KTH kuralıdır [K2]; katsayılar bizim: Romantik bas .05 son .10; Klasik .015/.04; Barok .005/.03; Satie .005/.025.
- Ritard [K3]: ölçülen icralarda son tempo ortalama %43 (%32-51), q ortalama 2,8, süre 6-11 nota; dinleyici q=2 ve 3'ü beğendi. Kaynağın otomatik metninde formül bozuktu; yukarıdaki, q=2'nin karekök olmasıyla uyumlu bilinen biçim.
- Öneri vson: eser sonu .45-.65, bölüm sonu .75-.85, cümle sonu .88-.94. Son nota x1,3-1,8.
- Aynı cümle ikinci gelişte kopya olmasın: velocity -6…-10, tepeyi bir vuruş kaydır.
- Rastgelelik küçük: zaman ±4-8 ms, velocity ±3.

### 2.3 Ezginin öne gelmesi

22 piyanistte ezgi tele ~20-30 ms erken varıyor; parmaklar ise neredeyse aynı anda basıyor. Sebep, gür notada çekicin daha hızlı gitmesi [K4]. MIDI'de bu kendiliğinden oluşmaz, ekle:

    one_ms = min(30, 1.2*(vel_ezgi - vel_eslik))

Yalnız piyano için. Üflemeli+piyano/arp: 0-15 ms. Yaylının atağı yavaşsa notayı 30-80 ms öne al (atağı ölçerek). Bası öne almak (30-60 ms) ancak büyük armoni değişiminde.

### 2.4 Denge

Ezgi 72 iken bas 54-58, eşlik 40-48, ikinci ezgi 60. Yani eşlik ezgiden ~6-8 dB aşağıda. 95 üstünü yalnız doruğa sakla.

### 2.5 CC11 ile nefesli, yaylı, koro

- Her parçanın başında CC11=100. Değerleri 20-40 ms'de bir gönder, basamak duyulmasın.
- 1 sn'den uzun nota: 80 → %50'sinde 105 → 72.
- Cümle kemeri: 75→110→75 (~3 dB). Gerçek crescendo: 45→113 (~8 dB).
- Velocity ve CC11 toplanır; ikisine birden tam kemer verme. Üflemelide velocity dar (±6), kemeri CC11 taşısın.
- Titreşim yok; uzun notayı CC11 kemeri ve arkadaki eşliğin hareketi canlı tutar.

### 2.6 Artikülasyon (legato geçişi olmadığı için)

- Solo üflemeli bağ: nota süresi = aralık + 0-10 ms. Bağ içi notalar -4…-6 velocity (atak yumuşar), bağın ilk notası tam.
- String Ensemble ve koro: +20-40 ms. Piyano: +10-30 ms, asıl bağı pedal yapar. Arp/gitar kendi söner.
- Aynı perdede bindirme yasak: en az 35 ms boşluk.
- Portato %80, staccato %45-50. Nefes: 6-9 sn'de bir 200-300 ms, önceki notadan kesilir.

### 2.7 Pedal, arpej, süs

- Pedal: yeni bas basıldıktan 30-60 ms sonra 0, 90-140 ms sonra 127. Bas tuşunu en az 150 ms tut. Diziler ve yarım seslerde daha sık.
- Arpejli akor: 25-45 ms aralık (ağır yerde 50-60), üst nota vuruşta, alttan üste +2 velocity. Yazılı değilse piyano 4-12, gitar 12-25 ms.
- Barok trill: üst notadan, vuruşta, 110→80 ms, son notada dur. Romantik trill: 70-85 ms, -10 velocity.
- Kısa çarpma 50-80 ms, -10; ağır parçada 90-120 ms. Uzun çarpma ana notanın yarısı; çarpma gür, çözülüm -10. Grupetto 80-110 ms/nota.

## 3. Hangi eser hangi çalgıyla? (ölçüme göre)

İlke: solo yaylı ezgiyi String Ensemble'a **verme**; kalabalık ve kimliksiz duyulur. Ezgiyi flüt, obua, klarnet, korno ya da Steinway alsın; yaylı zemin olsun.

| Eser | Birinci öneri | İkinci öneri |
|---|---|---|
| Pachelbel Kanon | Flüt + obua + klarnet (üç kanon sesi), arp, yaylı zemin, kontrbas | Klasik gitar + arp |
| Kuğu | **Klarnet** (pes-orta) + arp + hafif piyano | Korno + arp |
| Träumerei | **Steinway** | Klarnet + piyano |
| Barkarol | Flüt + klarnet ikilisi, arp, yaylı | Kadın koro + arp |
| Thaïs | **Flüt** + arp, ortada yaylı | Obua + arp |
| Intermezzo | **String Ensemble** + arp + korno, girişte obua | Koro katkılı |
| Boccherini Menuet | **Flüt + klasik gitar** (pizzicato yerine) | Obua + gitar + ince yaylı |
| Air | **Obua** + yaylı + gitar/kontrbas bas | Flüt + arp |
| Çello Prelüdü | **Klasik gitar** | Steinway |
| Jesu Joy | Üçleme obua ya da gitar, koral **koro** + korno, kontrbas | Steinway |
| Für Elise | **Steinway** | Klasik gitar |
| Ay Işığı 1 | **Steinway** | yok |
| Patetik 2 | **Steinway** | Klarnet + yaylı |
| Nocturne 9/2 | **Steinway** | yok |
| Mi minör Prelüd | **Steinway** | Klarnet + piyano |
| Clair de Lune | **Steinway** | Flüt + arp |
| Gymnopédie 1 | **Steinway** | Flüt/obua + gitar + arp |
| Serenat | **Klarnet + klasik gitar**, yankı flütte | Steinway |
| Ave Maria | **Flüt ya da klarnet + arp**, 2. bentte koro/yaylı | Steinway |
| Sabah | **Flüt, obua, yaylı, korno** (özgüne yakın) | yok |
| Dvořák Largo | **Obua pes bölge** (İngiliz kornosu yerine) + yaylı, korno | Klarnet |
| Brahms Ninni | Steinway ya da flüt + arp | Klarnet + arp |
| Klarnet Konçertosu 2 | **Klarnet + yaylı + korno** (özgüne yakın) | yok |
| Kış 2 | **Obua ya da flüt** ezgi, yağmur klasik gitar/arp, yaylı uzun ses | Steinway |
| Sarabande | **String Ensemble + gitar/arp + kontrbas**, sonda korno | Steinway |

İlk sınav: Gymnopédie 1, Ay Işığı, Çello Prelüdü (gitar), Klarnet Konçertosu. Özgün çalgısı sağlam olan ya da tek çalgıyla biten eserler en inandırıcı sonucu verir.

Ses sınırı: pes çello/keman hatlarını taşırken flüt Do4, obua Si♭3, klarnet Re3 altına inmesin; gerekirse oktav yukarı al.

## 4. Eser kartları

Vel = ezgi/bas/eşlik. Dinamik sayıları ezgi velocity'si; üflemeli/yaylıda aynı eğriyi CC11 ile yap. "+%" nota süresine eklenir. Nota bindirme 2.6'daki gibidir, farklıysa yazılıdır.

**1. Pachelbel Kanon** · dörtlük 56-66 (60)
- Rubato: 8 ölçüde +%2; sonda vson .65.
- Dinamik: 55 → 62 → 70 (onaltılıklar) → 82 (~%60-75) → 74. Vel 70/60/50; yeni giren ses +8.
- Artikülasyon: bas %88, sekizlik %85. Süs: cümle sonu kısa üst trill.
- Hata: üç sesi aynı renk ve ize koymak; bitmeyen crescendo.

**2. Kuğu** · dörtlük 56-66 (60)
- Rubato: tepe nota +%8-12; ana ezgi dönmeden önce +%15; sonda vson .55.
- Dinamik: 62, 68, 74, doruk ~%65-70'te 86, dönüş 64, son nota CC11 90→25. Vel 72/46/38; onaltılık grubunun ilki +5.
- Artikülasyon: kesintisiz bağ. Süs: yok.
- Hata: gür ya da mekanik onaltılık; nefes yeri koymamak.

**3. Träumerei** · dörtlük 56-68 (62)
- Rubato: yükselen sekizlikler %5-8 akar, tepe +%12-18; ö. 8 sonu +%18, ö. 16 sonu +%22; ö. 22 duraklı akor x1,8; vson .45.
- Dinamik: 58; ö. 2 → 66; ö. 6 → 72; ö. 22 → 74; son 40. Vel 68/50/42; iç ses taklitleri +8.
- Artikülasyon: bütün sesler bağlı. Süs: geniş akor 30-50 ms açılır, çarpma 90-120 ms.
- Hata: tepe notaya vurmak; iç sesleri akor sanmak.

**4. Barkarol** · noktalı dörtlük 44-52 (48)
- Rubato: 1. sekizlik +%4, sonraki ikisi -%2; ezgi girmeden +%8; vson .6.
- Dinamik: giriş 45, ezgi 62, büyük tekrar 80, son 36. Vel 66/50/40; ikinci ses -8.
- Artikülasyon: eşlik %65. Süs: çarpma 60 ms.
- Hata: altı eşit vuruş; valse dönen hız.

**5. Thaïs** · dörtlük 50-58 (54), orta bölüm 62-70
- Rubato: ilk nota +%10; ortada 8 ölçüde %15-20 hızlan; doruk vuruşu +%25; dönüş öncesi +%20; vson .5.
- Dinamik: 58→68; orta 72→96 (~%50-60); dönüş 60; son 42→30. Vel 72/46/40.
- Artikülasyon: uzun notada CC11 kemeri şart. Süs: küçük notalar 90-120 ms, ezgisel.
- Hata: doruğu baştan vermek; arpın örtmesi.

**6. Intermezzo** · dörtlük 48-56 (52)
- Rubato: 4 ölçü sonu +%8; büyük ezgiden (~ö. 20) önce 150-250 ms nefes; doruk +%12-20; vson .5.
- Dinamik: giriş 48-58, ezgi 70, doruk ~ö. 36-40 98, son 38 (CC11 50→120→30). Vel 78/62/48.
- Artikülasyon: yaylı +40 ms. Süs: yok; arp 30-40 ms açılır.
- Hata: girişi gür başlatmak.

**7. Boccherini Menuet** · dörtlük 96-112 (104), Trio 98
- Rubato: cümle sonu en çok +%3; bölüm başında 120 ms nefes; vson .75.
- Dinamik: 58; ikinci bölüm 68; Trio 62; tekrar -8. Vel 68/50/40; 1. vuruş +6.
- Artikülasyon: staccato %45-50; ikili bağın ikincisi %60. Süs: açılış küçük notaları 55-70 ms, -10.
- Hata: her vuruşu vurgulamak; ağır tempo.

**8. Air** · sekizlik 60-76 (68)
- Rubato: bas sabit ±5 ms; kadans +%3-4; vson .65.
- Dinamik: ilk uzun nota CC11 55→110→75; bölüm 1: 62-68; bölüm 2: 64→80; kapanış 60. Vel 72/54/46; geciktirim +8, çözülüm -8.
- Artikülasyon: bas %80-88. Süs: barok trill; tekrarda 2-3 ek süs.
- Hata: düz duran ilk nota; romantik yavaşlatma.

**9. Çello Prelüdü** · dörtlük 62-76 (68)
- Rubato: ölçünün bas notası +%8-15, sonraki 3 notada geri alınır; durak (~ö. 22) x1,8 + 250 ms; ~ö. 37-38 %6 hızlan; vson .5.
- Dinamik: 62; 58-74 dalga; duraktan sonra 52; ~ö. 31'den sona 60→100. Vel bas 76, tepe 68, dolgu 56.
- Artikülasyon: bası 200-350 ms çınlat. Süs: yok; son akor 60-80 ms açılır.
- Hata: 16 eşit nota; her ölçüde aynı esneme.

**10. Jesu Joy** · vuruş 62-72 (66)
- Rubato: ±%1; koral satırı sonu +%3; vson .65.
- Dinamik: üçleme yalnızken 64, koral varken 50; koral 74; son 48. Vel 74/54/50.
- Artikülasyon: koral %96, bas %85. Süs: koral kadansında kısa üst trill.
- Hata: koralin kaybolması; üçleme başına çekiç.

**11. Für Elise** · sekizlik 124-144 (132)
- Rubato: ilk Mi-Re# +%8 ile başlar, 4 notada toparlanır; temaya dönüş en çok +%20; vson .7.
- Dinamik: tema 54; Fa majör 64-70; tekrarlanan La basları 60→82; son tema 48. Vel 56/42/38.
- Artikülasyon: Fa majör eşliği %60; Mi-Re#'de pedal yok, diğerinde ölçü başı değişir. Süs: çarpma 50-60 ms.
- Hata: pedal bulanıklığı; zor yeri yavaşlatmak.

**12. Ay Işığı 1** · dörtlük 52-62 (56)
- Ölçü alla breve: ikilikte duy. Tovey, sekizlik sayan ağır 12/8 duygusuna karşı uyarır [K6].
- Rubato: üçleme ±%1,5; 4 ölçü sonu +%4; ~ö. 39-41 +%10; vson .6.
- Dinamik: çoğunlukla pp, en gürü p [K6]: 54-60; ~ö. 25-27 68; ~ö. 32-39 üçleme 46→62→44; son 34. Vel 58/44/33.
- Artikülasyon: ezgideki onaltılık son üçlemeden **sonra** gelir. Süs: yok.
- Pedal: Beethoven amortisörsüz çalınmasını ister; bugünün piyanosunda armoniyle değiştirilir [K6]. Bizde bırakma 60-90 ms gecikmeli.
- Hata: üçlemenin ezgiyi boğması; 45 altı tempo.

**13. Patetik 2** · sekizlik 56-66 (60)
- Rubato: 4 ölçü sonu +%4, 8 ölçü +%6; temaya dönüş +%8; vson .7.
- Dinamik: ö. 1-8 60; 9-16 66; 17-28 64-74; 29-36 58; 37-50 56→86 (~ö. 48)→50; 51-66 64; koda 40. Vel 64/48/38.
- Artikülasyon: ezgi +30 ms. Süs: grupetto 80-100 ms, yumuşak.
- Hata: temanın üç gelişinin aynı olması; kıpırdak eşlik.

**14. Nocturne Op. 9 No. 2** · sekizlik 100-120 (108)
- İlk baskıdaki metronom işaretini Ulusal Edisyon hatalı ve fazla hızlı sayar [K7].
- Rubato: bas düzenli, ezgi 20-60 ms sapar, ölçü başında buluşur; 4 ölçü sonu +%10-12; kadans (~ö. 32) 140→70→180 ms/nota. Ö. 16 koşusu az ağırlaşarak tek vuruşa sığabilir [K7].
- Dinamik: A 62, B 68-74, koda 66→98 (~ö. 30-32)→36. Vel 70/46/36.
- Artikülasyon: aynı perde tekrarları %80, her biri +3. Pedal her noktalı dörtlükte.
- Süs: ö. 7, 15, 23 trilinin küçük notası sol elle **aynı anda**; fazla süs ekleme [K7].
- Hata: um-pa-pa; ö. 11-12 ve 16'ya ek bas oktavı koymak (bugünkü piyanoda ağır [K7]).

**15. Mi minör Prelüd** · dörtlük 50-62 (56)
- Rubato: ö. 12 sonu +%12; ö. 16-18 %12-18 hızlan; ö. 23 durağı x2 + 400 ms sessizlik; son üç akor ~40.
- Dinamik: 52; ö. 12 48; **ö. 16-17 92**; ö. 19 62; ö. 21-23 40; son 34/32/30. Vel 60/38/32; akor tekrarı 32-29-31-28.
- Artikülasyon: akorlar %92, değişen iç ses +5; pedal her armoni değişiminde. Süs: 100 ms.
- Hata: dikiş makinesi akorlar; kısa kesilen sessizlik.

**16. Clair de Lune** · noktalı dörtlük 42-50 (46); ~ö. 27 56; ~ö. 37 62; ~ö. 51 46
- Rubato: açılışta uzun notaları tam say; ~ö. 15-26 ±%8 serbest, sonu +%15; vson .5.
- Dinamik: 48; ö. 15 44 → ö. 25 74; ö. 27 50; **~ö. 41 86**; dönüş 44; son 34. Vel 54/42/33.
- Artikülasyon: saldırısız bağ; en çok 2 armoni aynı pedalda. Süs: arpej 40-60 ms.
- Hata: ikileme-üçleme farkını silmek; ö. 27'de koşmak.

**17. Gymnopédie 1** · dörtlük 66-78 (72)
- Rubato: cümle sonu +%2-3; iki yarı arası +%8; vson .7.
- Dinamik: 46-60; ikinci yarı -4. Vel 56/44/34.
- Artikülasyon: bas 3 vuruş çınlar; pedal ölçü başında. Süs: yok.
- Hata: 2. vuruştaki akoru vurgulamak; romantik rubato.

**18. Serenat** · dörtlük 62-74 (68)
- Rubato: üçlemenin ilki +%8, diğerleri -%4; majörden önce +%10; vson .55.
- Dinamik: 60; yankı 48; majör 70; doruk ~%80 90; son 44. Vel 72/48/38.
- Artikülasyon: eşlik %45-55. Süs: çarpma 80-100 ms, ezgisel.
- Hata: üçlemeyi noktalı ritme çevirmek; yankının gür olması.

**19. Ave Maria** · dörtlük 28-36 (32)
- Rubato: altılama ±%1,5; cümle +%5; bent +%10; vson .65.
- Dinamik: giriş 40; ilk uzun nota CC11 65→105→80; doruk 82; bent sonu 52. Vel 70/44/34.
- Artikülasyon: cümle arası nefes 250 ms. Süs: küçük notalar 90-120 ms, vurgusuz.
- Hata: saat gibi altılama; düz uzun nota.

**20. Sabah** · noktalı dörtlük 48-60 (54)
- Rubato: 4 ölçüde +%3; yaylıdan önce +%8; vson .55.
- Dinamik: flüt 56, obua 60, flüt 62, obua 66; **yaylı ~ö. 21 90**; orta 64-76; korno 62; son 38. Vel 64/48/40.
- Artikülasyon: 4 ölçüde bir nefes. Süs: trill 65-75 ms.
- Hata: yaylı girişinin küçük kalması.

**21. Dvořák Largo** · dörtlük 42-52 (46), orta 52-60
- Rubato: 4 ölçü sonu +%7; sondaki kesik cümlelerde 300-600 ms sessizlik; vson .55.
- Dinamik: giriş korno 50→78→44; ezgi (~ö. 7) 58, tepe 66; büyük yükseliş 104; dönüş 54; son 32. Vel 64/46/38.
- Artikülasyon: noktalı ritim yumuşak, onaltılık -6. Süs: yok.
- Hata: marş gibi keskin nokta; gür zemin.

**22. Brahms Ninni** · dörtlük 66-76 (70)
- Rubato: iki kısa başlangıç notası +%4; 4 ölçü sonu +%5; vson .55.
- Dinamik: 50-64, her bent -5. Vel 58/42/32.
- Artikülasyon: senkoplu iç ses vurgusuz. Süs: yok.
- Hata: vals vurgusu; müzik kutusu düzlüğü.

**23. Klarnet Konçertosu 2** · dörtlük 40-48 (44)
- Rubato: 8 ölçü sonu +%4; dönüş öncesi küçük geçiş (~ö. 59) +%30 serbest + 200 ms; vson .7.
- Dinamik: solo 58, tutti 72; orta 64-76; **dönüş 48**; koda 60→38. Vel 66/46/38; pes klarnet +6.
- Artikülasyon: eşlik %80; bağ sonu %85 ve -6. Süs: trill üstten 80-90 ms.
- Hata: her notayı şişirmek; tuttinin solo düzeyinde kalması.

**24. Kış 2** · dörtlük 42-54 (48)
- Rubato: yağmur ±%1; kadans +%3; vson .7.
- Dinamik: 66, yankı 54, ikinci yarı 72, son nota CC11 100→60. Vel 74/52/42.
- Artikülasyon: yağmur %40 (gitar/arp), ±6 velocity. Süs: tekrarda geçiş notaları, üst trill.
- Hata: gür, mekanik yağmur; uzun viyola sesini unutmak.

**25. Sarabande** · ikilik 50-60 (54)
- Rubato: 4 ölçü sonu +%3; çeşitleme başında 150 ms nefes; vson .6.
- Dinamik: tema 66; 1. çeşitleme 58→72; 2. çeşitleme 76→96; son 90. Vel 78/66/54.
- Artikülasyon: uzun notalar %85-90; **2. vuruş +8 ve +%3**. Süs: üst trill, arpej 25-40 ms.
- Hata: 2. vuruşu ezmek; baştan sona gür.

## 5. Yapım sırası ve denetim

1. Sesleri ayır (ezgi, bas, eşlik), velocity farkını kur: en büyük kazanç.
2. Tempo haritası: kemer, bölüm sonu, son ritard. Hepsi bütün izlere ortak.
3. Piyano/arpta CC64; üflemeli/yaylı/koroda CC11.
4. Ezgi önceliği ve küçük rastgelelik.
5. Kısa-orta salon yankısı (1,6-2,2 sn, %12-20); legato eksiğini de biraz örter.
6. Denetle: aynı perde boşluğu ≥35 ms; ezgi-eşlik farkı ≥15 velocity; ezgi velocity sapması <6 ise düz çalıyor demektir; CC1, bend, pizzicato yok.

## 6. Kaynaklar

- [K1] Friberg, Generative Rules for Music Performance (1991; taranmış metin, bazı formüller bozuk): https://www.continuum-hypothesis.com/music/Friberg-GenerativeRulesMusic-1991.pdf
- [K2] Friberg, A Quantitative Rule System for Musical Performance (ilk ~%85'i tarandı): https://www.speech.kth.se/music/publications/thesisaf/sammfa2nd.htm
- [K3] Final ritard ve koşucu yavaşlaması: https://www.continuum-hypothesis.com/music/final_ritardando.pdf
- [K4] Goebl 2001, Melody lead in piano performance: https://iwk.mdw.ac.at/goebl/papers/Goebl_JASA2001_melodyLead.pdf
- [K5] Apple GarageBand kılavuzu: https://support.apple.com/guide/garageband/gbnd0fa9da54/mac
- [K6] Ay Işığı, Wikipedia: https://en.wikipedia.org/wiki/Piano_Sonata_No._14_(Beethoven)
- [K7] Chopin Ulusal Edisyonu, Nocturne notları: https://www.chopin-nationaledition.com/wp-content/uploads/2017/05/nocturnes_commentaries.pdf

Sayfalar özetleyici araçla okundu, satır satır değil. Okunamayanlar: Apple forumu 252837071 (yönlendirme), repp1.pdf (araç hatası), ijm.education Nocturne yazısı (ücretli). Ünlü yorumcular hakkında ölçülü kaynak bulunamadığı için yorumcu karşılaştırması yazılmadı.
