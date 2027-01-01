# Canlı Tarih Atlası

MÖ 9600'den bugüne insanlık tarihini 3B kabartma bir küre üzerinde canlandıran etkileşimli atlas.

**Siteyi aç:** https://fatihmazi.github.io/canli-tarih-atlasi/

- 800 olay ve 33 kişinin doğumdan ölüme hayat filmi: İlk Çağ, düşünürler, bilim insanları ve besteciler, peygamberler, İslam tarihi, Selçuklu, Osmanlı, dünya savaşları, Cumhuriyet
- Zamanla değişen sınırlar, antlaşma parşömenleri, kendi arazisi ve dizilişiyle canlanan savaşlar
- Kişi, şehir, savaş ve antlaşma araması
- Ders notları, 375 yazılı soru, haritalı ve sıralamalı sorular, günlük tekrar
- Her olayın paylaşılabilir bağlantısı
- Dönemine göre giydirilmiş 128 figür ve 130 yapı modeli
- Dönemin ezgileri ve 61 özgün/serbest ses kaydı
- Telefon, tablet ve bilgisayar için ayrı ekran düzenleri

Hz. Muhammed ve dört halife figürle gösterilmez. Öteki peygamberler maket figürlerle temsilî olarak canlandırılır. Siyer tarihleri TDV İslâm Ansiklopedisi'ne göredir.

## Önemli not

Metinleri ve soruları yapay zekâ (Claude) yazdı, bir öğretmen ya da uzman denetlemedi. Ayet ve hadis numaraları tek tek kaynaktan doğrulanmadı. Giysi, silah ve yapı bilgileri de genel tarih bilgisine dayanır. Eski peygamberlerin tarihleri ve bazı yerler geleneğe dayanır. Yanlış görürsen Issues bölümünden yaz.

## Dosyalar

Site kök klasördedir, derleme gerektirmez. `kaynak/` klasöründe metinler ve verileri üreten betikler durur. Betiklerin bazıları burada bulunmayan ham harita ve nota dosyalarını da ister.

## Kaynaklar ve kullanım

- Müzik listesi: “Müzikler” düğmesinden açılır. Büyük besteciler (`kaynak/besteciler.txt`), dünyanın eski ezgileri (`kaynak/dunya.txt`), gerçek kayıtlar, filmlerdeki eski ezgiler ve atlas için üretilenler ayrı ayrı durur. Türk eserlerinin notası [SymbTr](https://github.com/MTG/SymbTr) derlemesindendir, bilgisayar çalar.
- Ses kayıtları: Wikimedia Commons'tan çalınır. Her kaydın adı, yorumcusu, lisansı ve bağlantısı olay panelindeki “Çalan müzik” bölümünde yazar; liste `kaynak/kayit.txt`. Kayıt açılamazsa ezginin bilgisayarla çalınan hâli çalar.
- Antik ezgiler: Avusturya Bilimler Akademisi (Stefan Hagel) antik Yunan ve Mezopotamya müziği sayfalarındaki yorumlardan; icra bilgisayarladır.
- Türk ezgileri: [SymbTr](https://github.com/MTG/SymbTr), CC BY-NC-SA 4.0. Bu ezgilerden türetilen `ezgi.json` aynı lisansa bağlıdır: kaynak belirtilmeli, **ticari kullanılmamalı**.
- Harita: Natural Earth (kamu malı)
- 3B çizim: three.js (MIT)
