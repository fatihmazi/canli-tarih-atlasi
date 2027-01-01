import glob,re
T={f:open(f).read() for f in glob.glob('site/*.js')+glob.glob('*.txt')+['mkt.js'] if f not in('site/s6.js','site/s7.js','site/sahnesoru.js')}
def dg(bas,eski,yeni,say=1,uz=6000):
    # 'bas' geçen dosyada, ona en yakın 'eski'
    for f in T:
        i=T[f].find(bas)
        if i<0: continue
        L=[m.start() for m in re.finditer(re.escape(eski),T[f]) if abs(m.start()-i)<uz]
        if L:
            j=min(L,key=lambda j:abs(j-i));T[f]=T[f][:j]+yeni+T[f][j+len(eski):];print('ok',f,bas[:25]);return
    print('YOK',bas,eski,[f for f in T if bas in T[f]])
def her(e,y):
    n=0
    for f in T:
        k=T[f].count(e)
        if k:T[f]=T[f].replace(e,y);n+=k
    print('her',e[:30],n)
her('Baltayı taşıyan put','Kırılmayan büyük put')
her('Pers prensi Kyros,','Pers prensi Kiros,')
her('Vezüv yaklaşık sekiz yüz yıllık sessizliğinden sonra patlar.','Vezüv yüzyıllar süren sessizliğinden sonra patlar.')
her('Bir mantar, yoksul halkın','Mantara benzer bir mikrop, yoksul halkın')
dg('On altı yaşındaki imparator','On altı yaşındaki imparator','Çocuk yaştaki imparator')
dg('Kurtların yediği yazı',"'619'","'620'");dg('Üç yıl sonra',"'619'","'620'")
dg('Yaşlı ve yabancı',"14 Aralık 1754","13 Aralık 1754")
dg('Yedi sadrazam','Yedi sadrazam','Değişen sadrazamlar');dg('Üç yılda yedi kez','Üç yılda yedi kez','Üç yılda altı kez')
dg('Ölüleri gömün, yaşayanları doyurun','Başbakan Pombal şehri','Bu söz Başbakan Pombal’a atfedilir. Pombal şehri')
dg('Kurban Bayramı sabahı','Kurban Bayramı sabahı','Bayramın üçüncü günü');her('Halk bayram namazından çıkmıştır. Sabahın','Güneş yeni doğmuştur. Sabahın')
dg('Dört saatte barış','Dört saatte barış','Birkaç günde barış')
dg('Yetmiş dokuz yıl önce Edirne',"1717, İstanbul","1717, Edirne")
dg('Karşılıklı söz','29 Eylül 1808','29 Eylül – 7 Ekim 1808')
dg('Haliç’te fes fabrikası',"'1835'","'1833–1843'");her('Feshane, Eyüp’te fes ve ordu kumaşı üretir. Buharla çalışan ilk Osmanlı fabrikalarındandır.','Kadırga’da kurulan Feshane 1839’da Eyüp’e taşınır, fes ve ordu kumaşı üretir. 1843’te buhar makinesi gelir.')
dg('Yandan çarklılar',"'1854'","'1852'")
dg('Paris’i büyüleyen gösteri','1908, Paris','1908, Le Mans');her('Paris’i büyüleyen gösteri','Fransa’yı büyüleyen gösteri')
dg('Açılır, kapanır','1870–1871','1870–1873')
dg('Malta sürgünleri','Mart 1920 – 1921','1919 – 1921')
dg('Sultanahmet Mitingi','6 Haziran 1919','23 Mayıs 1919')
dg('Dergâh','1921–1922','1921–1923')
dg('Baştan kurulan şehir','1927–1938','1925–1938')
dg('Devletin başı','30 Ekim 1923','29 Ekim 1923, 20.45')
dg('Doksan dokuz gün','Doksan dokuz gün','Üç aylık parti')
dg('Genç öğretmenin sorusu','15 Nisan 1931','1928–1931')
dg('Aganta Burina Burinata',"'1945'","'1946'");dg('Sazımdan Sesler',"'1950'","'1949'");her('1272–1333','1272–1332')
dg('babasını tahttan indirir','26 Mayıs 1512','10 Haziran 1512')
dg('Vasvar','On gün sonra','Dokuz gün sonra')
for f in T:open(f,'w').write(T[f])
